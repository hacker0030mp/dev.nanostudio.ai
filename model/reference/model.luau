-- ModuleScript สำหรับ Roblox: ส่งข้อความฝึกเข้ามาเป็น string
local Model = {}
function Model.generate(data: string, seed: string): string
	local out = seed
	for _ = 1, 600 do
		local ctx = string.sub(out, -9)
		local pick: string? = nil
		local count, pos = 0, 1
		while true do
			local a, b = string.find(data, ctx, pos, true)
			if not a or not b or b >= #data then break end
			count += 1
			if math.random(count) == 1 then pick = string.sub(data, b + 1, b + 1) end
			pos = a + 1
		end
		if not pick then break end
		out ..= pick
	end
	return out
end
return Model
