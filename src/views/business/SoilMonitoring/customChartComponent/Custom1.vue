<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["地力等级", "土壤墒情", "肥力指数"],
    },
    xAxis: {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "地力等级",
        type: "line",
        data: [3.2, 3.3, 3.1, 3.4, 3.5, 3.3, 3.2, 3.4, 3.6, 3.5, 3.3, 3.4],
      },
      {
        name: "土壤墒情",
        type: "line",
        data: [65, 68, 62, 70, 72, 69, 66, 71, 73, 70, 68, 69],
      },
      {
        name: "肥力指数",
        type: "line",
        data: [75, 78, 72, 80, 82, 79, 76, 81, 83, 80, 78, 79],
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
