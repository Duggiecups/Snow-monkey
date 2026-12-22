
extends Node3D
class_name SnowMonkeysSnowboarding

@export var acceleration: float = 8.0
@export var max_speed: float = 25.0
@export var steering_speed: float = 2.8
@export var edge_control: float = 5.0
@export var air_control: float = 2.0

var current_speed: float = 0.0
var steering_input: float = 0.0
var edge_input: float = 0.0
var is_snowboarding: bool = false
var is_airborne: bool = false

func _physics_process(delta: float) -> void:
    if not is_snowboarding:
        return

    update_speed(delta)
    update_steering(delta)
    update_edge_control(delta)

func update_speed(delta: float) -> void:
    current_speed = min(
        current_speed + acceleration * delta,
        max_speed
    )

func update_steering(delta: float) -> void:
    var control_speed := air_control if is_airborne else steering_speed
    rotation.y -= steering_input * control_speed * delta

func update_edge_control(delta: float) -> void:
    if abs(edge_input) > 0.1:
        current_speed = max(
            0.0,
            current_speed - abs(edge_input) * edge_control * delta
        )

func set_steering(value: float) -> void:
    steering_input = clamp(value, -1.0, 1.0)

func set_edge_control(value: float) -> void:
    edge_input = clamp(value, -1.0, 1.0)

func start_snowboarding() -> void:
    is_snowboarding = true

func stop_snowboarding() -> void:
    is_snowboarding = false
    current_speed = 0.0

func set_airborne(value: bool) -> void:
    is_airborne = value
