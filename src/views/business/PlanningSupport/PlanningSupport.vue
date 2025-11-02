<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_6"
        class="card_6"
        shadow="always"
        title="规划辅助"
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
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="分析参数设置"
        headerColor="#000"
        :headerShow="true"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="select_1"
              id="select_1"
              class="select_1"
              label-width="140px"
              label="分析类型"
              prop="select_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择分析类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择分析类型"
                  :compReadonly="false"
                  v-model="modelOption.select_1"
                  :optionItem="select1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="cascader_1"
              id="cascader_1"
              class="cascader_1"
              label-width="140px"
              label="区域范围"
              prop="cascader_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择区域范围',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <cascader-component
                  style="width: 100%"
                  placeholder="请选择区域范围"
                  :showAllLevels="true"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.cascader_1"
                  :optionItem="cascader1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_1"
              id="date_range_picker_1"
              class="date_range_picker_1"
              label-width="140px"
              label="分析时间"
              prop="date_range_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择分析时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="checkbox_1"
              id="checkbox_1"
              class="checkbox_1"
              label-width="140px"
              label="优化目标"
              prop="checkbox_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择优化目标',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <checkbox-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.checkbox_1"
                  :optionItem="checkbox1OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </card-component>
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="潜力分布图"
          headerColor="#000"
          :headerShow="true"
        >
          <map-component
            id="map_1"
            class="map_1"
            ref="map_1"
            :mapAttribute="map1Mapattribute"
            :baseLayer="map1BaseLayer"
          />
        </card-component>
        <card-component
          id="card_4"
          class="card_4"
          shadow="always"
          title="推荐项目列表"
          headerColor="#000"
          :headerShow="true"
        >
          <!-- 高级表格 -->
          <div id="table_1" class="table_1 table-render-box">
            <el-table
              class="custom-table-default"
              highlight-current-row
              :data="table1List"
              :tooltip-options="{
                'popper-class':
                  'custom-table-tool-tips-default table-tool-tips',
              }"
              :style="{ '--lineHeight': '23px' }"
              @select="table1Select"
              @select-all="table1SelectAll"
              :stripe="true"
              :border="true"
              max-height="400"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="name"
                label="项目名称"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="location"
                label="位置"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="area"
                label="面积(亩)"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="potential"
                label="潜力等级"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.potential.configData"
                    :filterArray="table1CustomData.potential.filterData"
                    :columnValue="scope.row.potential"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="status"
                label="状态"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.status.configData"
                    :filterArray="table1CustomData.status.filterData"
                    :columnValue="scope.row.status"
                  />
                </template>
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="120"
                align="left"
              >
                <template #default="scope">
                  <div class="operate-box operate-box-left">
                    <button-component
                      icon=""
                      type="primary"
                      :style="{ 'margin-left': '0px' }"
                      plain
                      compSize="default"
                      buttonText="查看"
                    />
                  </div>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              background
              :popper-class="$setPopperClass('default')"
              layout="total, sizes, prev, pager, next, jumper"
              class="custom-pagination-default"
              :total="table1Total"
              v-model:page-size="table1PageSize"
              :page-sizes="[10, 20, 50, 100]"
              v-model:current-page="table1PageNumber"
            >
            </el-pagination>
          </div>
        </card-component>
      </flex-component>
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="分析统计"
        headerColor="#000"
        :headerShow="true"
      >
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <flex-component id="flex_4" ref="flex_4" class="flex_4">
              <image-component
                id="image_1"
                ref="image_1"
                class="image_1"
                fit=""
                src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
              />
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="潜力总面积"
              />
            </flex-component>
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="12,580 亩"
            />
          </normal-component>
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <flex-component id="flex_5" ref="flex_5" class="flex_5">
              <image-component
                id="image_2"
                ref="image_2"
                class="image_2"
                fit=""
                src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="推荐项目数"
              />
            </flex-component>
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="86 个"
            />
          </normal-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <flex-component id="flex_6" ref="flex_6" class="flex_6">
              <image-component
                id="image_3"
                ref="image_3"
                class="image_3"
                fit=""
                src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="高潜力区域"
              />
            </flex-component>
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="23 处"
            />
          </normal-component>
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <image-component
                id="image_4"
                ref="image_4"
                class="image_4"
                fit=""
                src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="预计投资"
              />
            </flex-component>
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="3.2 亿元"
            />
          </normal-component>
        </flex-component>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./PlanningSupport";
import mixinConfig from "./PlanningSupportConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "PlanningSupport",
  components: {},
  data() {
    return {
      modelOption: {
        checkbox_1: "",
        select_1: "",
        cascader_1: "",
        date_range_picker_1: "",
      },
      table1List: [
        {
          area: 850,
          name: "东城区高标准农田项目",
          location: "东城区A地块",
          id: "fdaOuN",
          potential: "high",
          status: "recommended",
        },
        {
          area: 1200,
          name: "西郊农业示范区",
          location: "西郊B区",
          id: "UuCHcw",
          potential: "high",
          status: "approved",
        },
        {
          area: 650,
          name: "南河生态农田改造",
          location: "南河沿岸",
          id: "wiaXzR",
          potential: "medium",
          status: "planning",
        },
        {
          area: 980,
          name: "北山梯田开发项目",
          location: "北山区",
          id: "vmbTJI",
          potential: "medium",
          status: "recommended",
        },
        {
          area: 1500,
          name: "中央平原农业园",
          location: "中央平原",
          id: "SVsLmA",
          potential: "high",
          status: "approved",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 5,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        potential: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "高",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "medium",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "low",
            },
          ],
        },
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "推荐",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "recommended",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已批准",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "规划中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "planning",
            },
          ],
        },
      },
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},
  },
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
    .card_6 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .card_2 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .form_1 {
        box-sizing: border-box;
        .select_1 {
          width: 50%;
          box-sizing: border-box;
        }
        .cascader_1 {
          width: 50%;
          box-sizing: border-box;
        }
        .date_range_picker_1 {
          width: 50%;
          box-sizing: border-box;
        }
        .checkbox_1 {
          width: 100%;
          box-sizing: border-box;
        }
      }
    }
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_3 {
        flex: 1;
        box-sizing: border-box;
        .map_1 {
          width: 100%;
          box-sizing: border-box;
          position: relative;
          height: 400px;
        }
      }
      .card_4 {
        flex: 1;
        box-sizing: border-box;
        .table_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
      }
    }
    .card_5 {
      box-sizing: border-box;
      .flex_3 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 20px;
        .normal_2 {
          padding: 20px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          .flex_4 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_1 {
              margin-right: 10px;
              width: 30px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 30px;
            }
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_3 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_3 {
          padding: 20px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .flex_5 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_2 {
              margin-right: 10px;
              width: 30px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 30px;
            }
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_5 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_4 {
          padding: 20px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          .flex_6 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_3 {
              margin-right: 10px;
              width: 30px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 30px;
            }
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_7 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_5 {
          padding: 20px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          .flex_7 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .image_4 {
              margin-right: 10px;
              width: 30px;
              margin: 0px 10px 0px 0px;
              box-sizing: border-box;
              height: 30px;
            }
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .text_9 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
  }
}
</style>
