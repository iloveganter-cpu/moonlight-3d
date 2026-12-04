"""Blender: for each lamp point, which meshes enclose it and are they light-tight (no transmission)?
blender -b X.blend -P shade_audit.py"""
import bpy

lamps = [o.matrix_world.translation.copy() for o in bpy.data.objects if "_LIGHT_" in o.name and o.type == "EMPTY"]
print("AUDIT lamps", len(lamps))
seen = {}
for o in bpy.data.objects:
    if o.type != "MESH":
        continue
    w = [o.matrix_world @ __import__("mathutils").Vector(c) for c in o.bound_box]
    lo = [min(v[i] for v in w) for i in range(3)]; hi = [max(v[i] for v in w) for i in range(3)]
    if not any(all(lo[i] - 0.005 <= p[i] <= hi[i] + 0.005 for i in range(3)) for p in lamps):
        continue
    for s in o.material_slots:
        m = s.material
        if not m or m.name in seen:
            continue
        b = m.node_tree and m.node_tree.nodes.get("Principled BSDF")
        if not b:
            continue
        t = b.inputs["Transmission Weight"].default_value
        c = b.inputs["Base Color"].default_value
        seen[m.name] = 1
        print("AUDIT mat %-36s glass=%-6s t=%.2f lum=%.2f metal=%.2f em=%.1f" % (
            m.name, m.get("ml_glass"), t, sum(c[:3]) / 3, b.inputs["Metallic"].default_value,
            b.inputs["Emission Strength"].default_value))
