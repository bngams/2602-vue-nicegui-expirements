from nicegui import ui


class D3LineChart(ui.element, component='d3_line_chart.js'):
    def __init__(self, *, width: int = 600, height: int = 400, data: list[dict] = None):
        super().__init__()
        self._props['width'] = width
        self._props['height'] = height
        self._props['data'] = data or []

    def set_data(self, data: list[dict]):
        self._props['data'] = data
        self.update()
        # self.run_method('setData', data)