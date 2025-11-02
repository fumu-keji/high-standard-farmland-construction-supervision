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
    tooltip: {},
    legend: {
      data: ["华东地区", "华南地区", "华北地区", "西部地区", "中部地区"],
    },
    radar: {
      indicator: [
        {
          name: "项目完成率",
          max: 100,
        },
        {
          name: "资金使用率",
          max: 100,
        },
        {
          name: "建设进度",
          max: 100,
        },
        {
          name: "质量达标率",
          max: 100,
        },
        {
          name: "投资回报率",
          max: 100,
        },
        {
          name: "社会效益",
          max: 100,
        },
      ],
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [85, 92, 78, 88, 76, 82],
            name: "华东地区",
          },
          {
            value: [78, 85, 82, 79, 88, 85],
            name: "华南地区",
          },
          {
            value: [82, 78, 85, 82, 79, 78],
            name: "华北地区",
          },
          {
            value: [75, 82, 79, 85, 82, 80],
            name: "西部地区",
          },
          {
            value: [88, 79, 82, 78, 85, 83],
            name: "中部地区",
          },
        ],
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
