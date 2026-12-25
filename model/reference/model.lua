local f = assert(io.open("data.txt", "rb"))
local data = f:read("*a")
f:close()
math.randomseed(os.time())
local out = arg[1] or data:sub(1, 9)
for _ = 1, 600 do
  local ctx, pick, count, pos = out:sub(-9), nil, 0, 1
  while true do
    local a, b = data:find(ctx, pos, true)
    if not a or b >= #data then break end
    count = count + 1
    if math.random(count) == 1 then pick = data:sub(b + 1, b + 1) end
    pos = a + 1
  end
  if not pick then break end
  out = out .. pick
end
print(out)
