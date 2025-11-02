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
      trigger: "item",
    },
    legend: {
      data: ["华东地区", "华南地区", "华北地区"],
    },
    radar: {
      indicator: [
        {
          name: "建设质量",
          max: 100,
        },
        {
          name: "运营效率",
          max: 100,
        },
        {
          name: "创新能力",
          max: 100,
        },
        {
          name: "服务水平",
          max: 100,
        },
        {
          name: "资源配置",
          max: 100,
        },
        {
          name: "风险控制",
          max: 100,
        },
      ],
    },
    series: [
      {
        name: "绩效评估",
        type: "radar",
        data: [
          {
            value: [92, 88, 85, 90, 87, 89],
            name: "华东地区",
          },
          {
            value: [88, 92, 80, 85, 90, 86],
            name: "华南地区",
          },
          {
            value: [85, 80, 88, 82, 78, 90],
            name: "华北地区",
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
