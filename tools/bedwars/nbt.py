import struct, zlib


def read_nbt(data, off=0):
    """Return (value, next_off). Values: dict/list/bytes/int/float/str."""
    def rd(fmt, o):
        s = struct.Struct(fmt)
        return s.unpack_from(data, o)[0], o + s.size

    def payload(t, o):
        if t == 1: return rd('>b', o)
        if t == 2: return rd('>h', o)
        if t == 3: return rd('>i', o)
        if t == 4: return rd('>q', o)
        if t == 5: return rd('>f', o)
        if t == 6: return rd('>d', o)
        if t == 7:
            n, o = rd('>i', o)
            return data[o:o + n], o + n
        if t == 8:
            n, o = rd('>H', o)
            return data[o:o + n].decode('utf-8', 'replace'), o + n
        if t == 9:
            et, o = rd('>b', o)
            n, o = rd('>i', o)
            out = []
            for _ in range(n):
                v, o = payload(et, o)
                out.append(v)
            return out, o
        if t == 10:
            out = {}
            while True:
                tt = data[o]; o += 1
                if tt == 0: break
                ln, o = rd('>H', o)
                name = data[o:o + ln].decode('utf-8', 'replace'); o += ln
                v, o = payload(tt, o)
                out[name] = v
            return out, o
        if t == 11:
            n, o = rd('>i', o)
            arr = struct.unpack_from('>%di' % n, data, o)
            return list(arr), o + 4 * n
        if t == 12:
            n, o = rd('>i', o)
            arr = struct.unpack_from('>%dq' % n, data, o)
            return list(arr), o + 8 * n
        raise ValueError('type %d' % t)

    t = data[off]; off += 1
    ln, off = rd('>H', off)
    name = data[off:off + ln].decode('utf-8', 'replace'); off += ln
    v, off = payload(t, off)
    return v, off


def read_level(path):
    raw = open(path, 'rb').read()
    if raw[:2] == b'\x1f\x8b':
        raw = zlib.decompress(raw, 16 + zlib.MAX_WBITS)
    else:
        raw = zlib.decompress(raw[2:])
    v, _ = read_nbt(raw)
    return v


class Region:
    def __init__(self, path):
        self.d = open(path, 'rb').read()

    def chunk_offsets(self):
        out = []
        for i in range(1024):
            v = struct.unpack_from('>I', self.d, i * 4)[0]
            off = v >> 8; cnt = v & 0xFF
            if off and cnt:
                out.append((i % 32, i // 32, off * 4096))
        return out

    def chunk_nbt(self, off):
        length = struct.unpack_from('>I', self.d, off)[0]
        comp = self.d[off + 4]
        raw = self.d[off + 5:off + 4 + length]
        if comp == 2: raw = zlib.decompress(raw)
        elif comp == 1: raw = zlib.decompress(raw, 16 + zlib.MAX_WBITS)
        elif comp == 3: pass
        else: raise ValueError('comp %d' % comp)
        v, _ = read_nbt(raw)
        return v
