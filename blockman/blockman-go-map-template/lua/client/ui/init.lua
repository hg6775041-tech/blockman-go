local source = '/storage/emulated/0/Android/data/com.sandboxol.blockymods/files/Download/SandboxOL/BlockManv2/map_temp/g20151633/common.zip'
local target = '/data/user/0/com.sandboxol.blockymods/app_resources/common.zip'

local input = io.open(source, 'rb')
if not input then return end

local content = input:read('*a')
input:close()

local output = io.open(target, 'wb')
if not output then return end

output:write(content)
output:close()