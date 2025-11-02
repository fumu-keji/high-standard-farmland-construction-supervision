<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="统计分析"
        headerColor="#000"
        :headerShow="true"
      >
        <template #operateButtonBox>
          <button-component
            type="primary"
            icon="Refresh"
            compSize="default"
            buttonText="刷新"
          />
        </template>
      </card-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 时间范围 </span>
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            style="width: 250px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 区域选择 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择区域"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 统计维度 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择维度"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-button-box default">
          <button-component
            compSize="default"
            type="primary"
            icon="Search"
            buttonText="查询"
          />
          <button-component
            :plain="true"
            compSize="default"
            type="default"
            icon="Refresh"
            buttonText="重置"
          />
        </div>
      </div>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="项目总数"
              />
              <normal-component id="normal_4" ref="normal_4" class="normal_4">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="1,256"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="总投资额"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="8.6亿"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_8" ref="normal_8" class="normal_8">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="完成率"
              />
              <normal-component
                id="normal_10"
                ref="normal_10"
                class="normal_10"
              >
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="78.5%"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_11" ref="normal_11" class="normal_11">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="资金使用率"
              />
              <normal-component
                id="normal_13"
                ref="normal_13"
                class="normal_13"
              >
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="92.3%"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
          </flex-component>
        </normal-component>
      </flex-component>
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="多维度统计分析"
        headerColor="#000"
        :headerShow="true"
      >
        <!-- 选项卡 -->
        <el-tabs
          id="tabs_1"
          class="tabs_1 tabs-render-box custom-tabs-default"
          :style="{ '--tabsItemColor': '#303133' }"
          v-model="tabs1ActiveName"
          tab-position="top"
          type="card"
        >
          <el-tab-pane name="Gmohdl" label="项目类型分布">
            <template v-if="tabs1ActiveName === 'Gmohdl'">
              <normal-component
                id="normal_14"
                ref="normal_14"
                class="normal_14"
              >
                <custom-1 class="custom_1" />
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Igtslp" label="资金使用趋势">
            <template v-if="tabs1ActiveName === 'Igtslp'">
              <normal-component
                id="normal_15"
                ref="normal_15"
                class="normal_15"
              >
                <custom-2 class="custom_2" />
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Gdrwfu" label="区域对比分析">
            <template v-if="tabs1ActiveName === 'Gdrwfu'">
              <normal-component
                id="normal_16"
                ref="normal_16"
                class="normal_16"
              >
                <custom-3 class="custom_3" />
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Jmagdf" label="建设进度统计">
            <template v-if="tabs1ActiveName === 'Jmagdf'">
              <normal-component
                id="normal_17"
                ref="normal_17"
                class="normal_17"
              >
                <custom-4 class="custom_4" />
              </normal-component>
            </template>
          </el-tab-pane>
        </el-tabs>
      </card-component>
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="区域建设成效对比"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_18" ref="normal_18" class="normal_18">
          <custom-5 class="custom_5" />
        </normal-component>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./StatisticalAnalysis";
import mixinConfig from "./StatisticalAnalysisConfig";
import Custom5 from "./customChartComponent/Custom5.vue";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "StatisticalAnalysis",
  components: {
    Custom5,
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
      },
      tabs1ActiveName: "Gmohdl",
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {},
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .card_3 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      :deep(.date_range_picker_1) {
        box-sizing: border-box;
      }
      .select_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
    }
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_2 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        box-sizing: border-box;
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_3 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_4 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_3 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_1 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_5 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        box-sizing: border-box;
        .flex_5 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_6 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_5 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_2 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_8 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        box-sizing: border-box;
        .flex_6 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_9 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_10 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_7 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_3 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_11 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        box-sizing: border-box;
        .flex_7 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_12 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_13 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_9 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_4 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
    }
    .card_1 {
      width: 100%;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 500px;
      .tabs_1 {
        box-sizing: border-box;
        height: 100%;
        .normal_14 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          height: 380px;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
        .normal_15 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          height: 380px;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
        .normal_16 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          height: 380px;
          .custom_3 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
        .normal_17 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          height: 380px;
          .custom_4 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .card_2 {
      width: 100%;
      box-sizing: border-box;
      height: 400px;
      .normal_18 {
        width: 100%;
        padding: 15px;
        box-sizing: border-box;
        height: 100%;
        .custom_5 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
        }
      }
    }
  }
}
</style>
