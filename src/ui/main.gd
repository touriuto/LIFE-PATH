extends Control

const STRINGS_PATH := "res://data/localization/ja.json"

var strings: Dictionary = {}
var title_label: Label
var subtitle_label: Label
var status_label: Label
var start_button: Button


func _ready() -> void:
	strings = _load_strings()
	_build_ui()
	_apply_text()
	print("Phase 0 boot screen loaded.")


func _build_ui() -> void:
	var background := ColorRect.new()
	background.name = "Background"
	background.color = Color("#102a43")
	background.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(background)

	var margin := MarginContainer.new()
	margin.name = "SafeArea"
	margin.set_anchors_preset(Control.PRESET_FULL_RECT)
	margin.add_theme_constant_override("margin_left", 64)
	margin.add_theme_constant_override("margin_top", 48)
	margin.add_theme_constant_override("margin_right", 64)
	margin.add_theme_constant_override("margin_bottom", 48)
	add_child(margin)

	var layout := VBoxContainer.new()
	layout.name = "TitleLayout"
	layout.alignment = BoxContainer.ALIGNMENT_CENTER
	layout.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	layout.size_flags_vertical = Control.SIZE_EXPAND_FILL
	layout.add_theme_constant_override("separation", 18)
	margin.add_child(layout)

	title_label = Label.new()
	title_label.name = "TitleLabel"
	title_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	title_label.add_theme_font_size_override("font_size", 42)
	layout.add_child(title_label)

	subtitle_label = Label.new()
	subtitle_label.name = "SubtitleLabel"
	subtitle_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	subtitle_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	subtitle_label.add_theme_font_size_override("font_size", 22)
	layout.add_child(subtitle_label)

	start_button = Button.new()
	start_button.name = "StartButton"
	start_button.custom_minimum_size = Vector2(280, 56)
	start_button.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	start_button.pressed.connect(_on_start_pressed)
	layout.add_child(start_button)

	status_label = Label.new()
	status_label.name = "StatusLabel"
	status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	status_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	status_label.add_theme_font_size_override("font_size", 18)
	layout.add_child(status_label)


func _apply_text() -> void:
	title_label.text = _t("ui.title")
	subtitle_label.text = _t("ui.phase0.subtitle")
	start_button.text = _t("ui.phase0.start_button")
	status_label.text = _t("ui.phase0.status")


func _on_start_pressed() -> void:
	status_label.text = _t("ui.phase0.ready")
	print("Phase 0 readiness check clicked.")


func _load_strings() -> Dictionary:
	var file := FileAccess.open(STRINGS_PATH, FileAccess.READ)
	if file == null:
		push_warning("Localization file is missing: %s" % STRINGS_PATH)
		return {}

	var parsed: Variant = JSON.parse_string(file.get_as_text())
	if typeof(parsed) != TYPE_DICTIONARY:
		push_warning("Localization file is not a dictionary: %s" % STRINGS_PATH)
		return {}

	return parsed


func _t(key: String) -> String:
	return str(strings.get(key, key))
