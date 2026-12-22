
extends Node
class_name SnowMonkeysMultiplayer

const MAX_PLAYERS := 20
const DEFAULT_PORT := 7777

var player_name := "SnowMonkey"
var lobby_code := ""
var is_private_lobby := false

signal lobby_created(code: String)
signal player_joined(id: int)
signal player_left(id: int)
signal connection_failed

func create_private_lobby() -> void:
    is_private_lobby = true
    lobby_code = generate_lobby_code()

    var peer := ENetMultiplayerPeer.new()
    var error := peer.create_server(DEFAULT_PORT, MAX_PLAYERS)

    if error != OK:
        connection_failed.emit()
        return

    multiplayer.multiplayer_peer = peer
    lobby_created.emit(lobby_code)

func create_public_lobby() -> void:
    is_private_lobby = false
    lobby_code = generate_lobby_code()

    var peer := ENetMultiplayerPeer.new()
    var error := peer.create_server(DEFAULT_PORT, MAX_PLAYERS)

    if error != OK:
        connection_failed.emit()
        return

    multiplayer.multiplayer_peer = peer
    lobby_created.emit(lobby_code)

func join_lobby(ip_address: String) -> void:
    var peer := ENetMultiplayerPeer.new()
    var error := peer.create_client(ip_address, DEFAULT_PORT)

    if error != OK:
        connection_failed.emit()
        return

    multiplayer.multiplayer_peer = peer

func generate_lobby_code() -> String:
    var characters := "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    var code := ""

    for i in range(6):
        code += characters[randi() % characters.length()]

    return code

func leave_lobby() -> void:
    multiplayer.multiplayer_peer = null
    lobby_code = ""
