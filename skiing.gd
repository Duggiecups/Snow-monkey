
extends Node3D
class_name SnowMonkeysSkiing

@export var acceleration: float = 9.0
@export var max_speed: float = 28.0
@export var turn_speed: float = 2.5
@export var friction: float = 3.0
@export var hockey_stop_strength: float = 12.0

var current_speed: float = 0.0
var turn_input: float = 0.0
var is_skiing: bool = false
var is_hockey_stopping: bool = false

func _physics_process(delta: float) -> void:
    if not is_skiing:
        return

    update_speed(delta)
    update_turning(delta)

func update_speed(delta: float) -> void:
    current_speed += acceleration * delta
    current_speed = min(current_speed, max_speed)

    if is_hockey_stopping:
        current_speed = move_toward(
            current_speed,
            0.0,
            hockey_stop_strength * delta
        )

func update_turning(delta: float) -> void:
    rotation.y -= turn_input * turn_speed * delta

func start_skiing() -> void:
    is_skiing = true

func stop_skiing() -> void:
    is_skiing = false
    current_speed = 0.0

func set_turn_input(value: float) -> void:
    turn_input = clamp(value, -1.0, 1.0)

func hockey_stop(active: bool) -> void:
    is_hockey_stopping = active
