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
    color: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["项目数量", "投资额", "完成率", "资金使用率", "建设进度"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["华东", "华南", "华北", "西部", "中部"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "项目数量",
        type: "bar",
        data: [320, 302, 301, 334, 390],
      },
      {
        name: "投资额",
        type: "bar",
        data: [120, 132, 101, 134, 90],
      },
      {
        name: "完成率",
        type: "bar",
        data: [220, 182, 191, 234, 290],
      },
      {
        name: "资金使用率",
        type: "bar",
        data: [150, 232, 201, 154, 190],
      },
      {
        name: "建设进度",
        type: "bar",
        data: [98, 77, 101, 99, 40],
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
