import numpy as np
from nicegui import ui
from tres_cloud_points import TresCloudPoints


def generate_data(frequency: float = 1.0):
    """Generate 3D sine/cosine wave data as a point cloud."""
    x, y = np.meshgrid(np.linspace(-3, 3, 30), np.linspace(-3, 3, 30))
    z = np.sin(x * frequency) * np.cos(y * frequency) + 1
    points = np.dstack([x, y, z]).reshape(-1, 3)
    colors = points / [6, 6, 2] + [0.5, 0.5, 0]
    return points, colors


# Create the UI
ui.label('TresJS Point Cloud Demo').classes('text-2xl font-bold mb-4')

with ui.row().classes('w-full items-center gap-4'):
    ui.label('Frequency:')
    frequency_label = ui.label('1.0').classes('font-mono')

# Create point cloud with initial data
points, colors = generate_data()
point_cloud = TresCloudPoints(points, colors, point_size=0.1)
point_cloud.classes('w-full h-96 border-2 border-gray-300 rounded')


# Add slider to control frequency
def update_frequency(e):
    frequency_label.text = f'{e.value:.1f}'
    new_points, new_colors = generate_data(e.value)
    point_cloud.set_points(new_points, new_colors)


ui.slider(min=0.1, max=3, step=0.1, value=1) \
    .classes('w-full') \
    .on_value_change(update_frequency)

ui.run()
