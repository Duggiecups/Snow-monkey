
extends CharacterBody3D
class_name SnowMonkeyPlayer

@export_group("Movement")
@export var gravity: float = 18.0
@export var push_strength: float = 7.0
@export var max_speed: float = 12.0
@export var jump_strength: float = 5.0

@export_group("VR")
@export var head: XROrigin3D
@export var left_hand: XRController3D
@export var right_hand: XRController3D

var previous_left_hand := Vector3.ZERO
var previous_right_hand := Vector3.ZERO

func _ready() -> void:
    if head == null:
        push_warning("VR head reference is missing!")

func _physics_process(delta: float) -> void:
    if head == null:
        return

    if not is_on_floor():
        velocity.y -= gravity * delta

    arm_movement(delta)
    move_and_slide()

func arm_movement(delta: float) -> void:
    if left_hand == null or right_hand == null:
        return

    var left_position = left_hand.global_position
    var right_position = right_hand.global_position

    var left_motion = previous_left_hand - left_position
    var right_motion = previous_right_hand - right_position

    if previous_left_hand != Vector3.ZERO:
        velocity += left_motion * push_strength / delta

    if previous_right_hand != Vector3.ZERO:
        velocity += right_motion * push_strength / delta

    previous_left_hand = left_position
    previous_right_hand = right_position

    if velocity.length() > max_speed:
        velocity = velocity.normalized() * max_speed

func reset_hand_tracking() -> void:
    previous_left_hand = Vector3.ZERO
    previous_right_hand = Vector3.ZERO
