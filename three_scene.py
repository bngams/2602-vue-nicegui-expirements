from nicegui import ui


class ThreeScene(ui.element, component='three_scene.js'):
    def __init__(self, *, width: int = 600, height: int = 400):
        super().__init__()
        self._props['width'] = width
        self._props['height'] = height