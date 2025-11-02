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
    color: ["#409EFF", "#67C23A", "#E6A23C", "#F56C6C", "#909399"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
      },
    },
    legend: {
      data: ["2021年", "2022年", "2023年", "2024年"],
      top: 20,
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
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
      name: "产量(万吨)",
    },
    series: [
      {
        name: "2021年",
        type: "line",
        smooth: true,
        data: [120, 132, 101, 134, 90, 230, 210, 220, 182, 191, 234, 290],
      },
      {
        name: "2022年",
        type: "line",
        smooth: true,
        data: [150, 232, 201, 154, 190, 330, 310, 320, 282, 291, 334, 390],
      },
      {
        name: "2023年",
        type: "line",
        smooth: true,
        data: [220, 282, 291, 234, 290, 430, 410, 420, 382, 391, 434, 490],
      },
      {
        name: "2024年",
        type: "line",
        smooth: true,
        data: [320, 382, 391, 334, 390, 530, 510, 520, 482, 491, 534, 590],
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
