from nicegui import ui
from d3_line_chart import D3LineChart

# ui.add_head_html('''
#         <script src="https://d3js.org/d3.v7.min.js"></script>
#     ''')

chart = D3LineChart(width=800, height=500, data=[
    {'date': '2023-01-01', 'value': 30},
    {'date': '2023-02-01', 'value': 50},
    {'date': '2023-03-01', 'value': 80},
    {'date': '2023-04-01', 'value': 65},
    {'date': '2023-05-01', 'value': 95},
    {'date': '2023-06-01', 'value': 70}
])

ui.button('Refresh', on_click=lambda: chart.set_data([
    {'date': '2023-01-01', 'value': 40},
    {'date': '2023-02-01', 'value': 60},        
    {'date': '2023-03-01', 'value': 90},
    {'date': '2023-04-01', 'value': 75},
    {'date': '2023-05-01', 'value': 100},
    {'date': '2023-06-01', 'value': 80}
]))

ui.run()