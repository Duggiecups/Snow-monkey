
extends Node3D
class_name SnowMonkeysMountain

@export var mountain_height: float = 180.0
@export var mountain_radius: float = 130.0
@export var resolution: int = 100

func _ready() -> void:
    generate_mountain()

func generate_mountain() -> void:
    var mesh_instance := MeshInstance3D.new()
    var mesh := ArrayMesh.new()
    var surface := SurfaceTool.new()

    surface.begin(Mesh.PRIMITIVE_TRIANGLES)

    for z in range(resolution):
        for x in range(resolution):
            var u := float(x) / float(resolution - 1)
            var v := float(z) / float(resolution - 1)

            var px := (u - 0.5) * mountain_radius * 2.0
            var pz := (v - 0.5) * mountain_radius * 2.0

            var distance := Vector2(px, pz).length()
            var height := mountain_height * max(
                0.0,
                1.0 - distance / mountain_radius
            )

            height += sin(px * 0.08) * 3.0
            height += cos(pz * 0.06) * 4.0

            surface.set_uv(Vector2(u, v))
            surface.add_vertex(Vector3(px, height, pz))

    for z in range(resolution - 1):
        for x in range(resolution - 1):
            var i := z * resolution + x

            surface.add_index(i)
            surface.add_index(i + resolution)
            surface.add_index(i + 1)

            surface.add_index(i + 1)
            surface.add_index(i + resolution)
            surface.add_index(i + resolution + 1)

    surface.generate_normals()
    surface.commit(mesh)

    mesh_instance.mesh = mesh

    var material := StandardMaterial3D.new()
    material.albedo_color = Color(0.88, 0.94, 1.0)
    material.roughness = 1.0

    mesh_instance.material_override = material
    add_child(mesh_instance)
