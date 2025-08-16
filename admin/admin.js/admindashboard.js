var BarChartOption = {
  series: [{
    data: [10, 8, 6, 4, 2]
  }],
  chart: {
    type: 'bar',
    height: 350,
    toolbar: {
      show: false
    },
  },
  colors: ["blue", "red", "green", "yellow", "purple"],
  plotOptions: {
    bar: {
      borderRadius: 4,
      borderRadiusApplication: 'end',
      horizontal: false,
      columnWidth: "40%" 
    }
  },
  dataLabels: {
    enabled: false
  },
  xaxis: {
    categories: ['Laptop', 'tablet', 'desktop', 'phones', 'gadget'],
    title: {
      text: "Count"
    }
  }
};

var BarChart = new ApexCharts(document.querySelector("#BarChart"), BarChartOption);
BarChart.render();


      
      
    



