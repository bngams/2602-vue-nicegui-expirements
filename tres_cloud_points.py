from nicegui import ui
import numpy as np


class TresCloudPoints(ui.element, component='tres_cloud_points.js', esm={'tres_cloud_points': 'dist'}):
    def __init__(self, points: np.ndarray = None, colors: np.ndarray = None, *, point_size: float = 0.1):
        """
        Create a 3D point cloud visualization using TresJS.

        Args:
            points: Numpy array of shape (N, 3) containing [x, y, z] coordinates
            colors: Numpy array of shape (N, 3) containing [r, g, b] values (0-1 range)
            point_size: Size of each point in the visualization
        """
        super().__init__()
        self._props['pointSize'] = point_size

        if points is not None:
            self._props['points'] = points.tolist() if isinstance(points, np.ndarray) else points
        else:
            self._props['points'] = []

        if colors is not None:
            self._props['colors'] = colors.tolist() if isinstance(colors, np.ndarray) else colors
        else:
            self._props['colors'] = []

    def set_points(self, points: np.ndarray, colors: np.ndarray = None):
        """
        Update the point cloud with new data.

        Args:
            points: Numpy array of shape (N, 3) containing [x, y, z] coordinates
            colors: Numpy array of shape (N, 3) containing [r, g, b] values (0-1 range)
        """
        self._props['points'] = points.tolist() if isinstance(points, np.ndarray) else points

        if colors is not None:
            self._props['colors'] = colors.tolist() if isinstance(colors, np.ndarray) else colors

        self.update()
