
extends Node
class_name SnowMonkeysLobby

signal lobby_code_updated(code: String)
signal lobby_status_updated(message: String)

var current_code: String = ""
var is_private: bool = false
var player_count: int = 1
var max_players: int = 20

func create_lobby(private_lobby: bool) -> void:
    is_private = private_lobby
    current_code = generate_code()

    lobby_code_updated.emit(current_code)
    lobby_status_updated.emit("Lobby created!")

func join_lobby(code: String) -> void:
    code = code.strip_edges().to_upper()

    if code.length() != 6:
        lobby_status_updated.emit("Invalid lobby code.")
        return

    current_code = code
    lobby_status_updated.emit("Connecting to lobby...")

func update_player_count(count: int) -> void:
    player_count = clamp(count, 0, max_players)
    lobby_status_updated.emit(
        "Players: %d/%d" % [player_count, max_players]
    )

func leave_lobby() -> void:
    current_code = ""
    player_count = 1
    lobby_status_updated.emit("You left the lobby.")

func generate_code() -> String:
    const CHARACTERS := "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    var result := ""

    for i in range(6):
        result += CHARACTERS[randi() % CHARACTERS.length()]

    return result
