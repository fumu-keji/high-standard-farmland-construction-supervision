<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="建设实况"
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
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="项目列表"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <normal-component id="normal_4" ref="normal_4" class="normal_4">
                <flex-component id="flex_2" ref="flex_2" class="flex_2">
                  <text-component
                    id="text_1"
                    ref="text_1"
                    class="text_1"
                    text="城市轨道交通项目"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="进行中"
                  />
                </flex-component>
                <flex-component id="flex_3" ref="flex_3" class="flex_3">
                  <text-component
                    id="text_2"
                    ref="text_2"
                    class="text_2"
                    text="监控点："
                  />
                  <text-component
                    id="text_3"
                    ref="text_3"
                    class="text_3"
                    text="12个"
                  />
                </flex-component>
              </normal-component>
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <flex-component id="flex_4" ref="flex_4" class="flex_4">
                  <text-component
                    id="text_4"
                    ref="text_4"
                    class="text_4"
                    text="高速公路建设项目"
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="warning"
                    tagText="待审核"
                  />
                </flex-component>
                <flex-component id="flex_5" ref="flex_5" class="flex_5">
                  <text-component
                    id="text_5"
                    ref="text_5"
                    class="text_5"
                    text="监控点："
                  />
                  <text-component
                    id="text_6"
                    ref="text_6"
                    class="text_6"
                    text="8个"
                  />
                </flex-component>
              </normal-component>
              <normal-component id="normal_6" ref="normal_6" class="normal_6">
                <flex-component id="flex_6" ref="flex_6" class="flex_6">
                  <text-component
                    id="text_7"
                    ref="text_7"
                    class="text_7"
                    text="桥梁改造工程"
                  />
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    type="success"
                    tagText="进行中"
                  />
                </flex-component>
                <flex-component id="flex_7" ref="flex_7" class="flex_7">
                  <text-component
                    id="text_8"
                    ref="text_8"
                    class="text_8"
                    text="监控点："
                  />
                  <text-component
                    id="text_9"
                    ref="text_9"
                    class="text_9"
                    text="6个"
                  />
                </flex-component>
              </normal-component>
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <flex-component id="flex_8" ref="flex_8" class="flex_8">
                  <text-component
                    id="text_10"
                    ref="text_10"
                    class="text_10"
                    text="市政道路工程"
                  />
                  <tag-component
                    id="tag_4"
                    ref="tag_4"
                    class="tag_4"
                    type="info"
                    tagText="已完工"
                  />
                </flex-component>
                <flex-component id="flex_9" ref="flex_9" class="flex_9">
                  <text-component
                    id="text_11"
                    ref="text_11"
                    class="text_11"
                    text="监控点："
                  />
                  <text-component
                    id="text_12"
                    ref="text_12"
                    class="text_12"
                    text="15个"
                  />
                </flex-component>
              </normal-component>
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <flex-component id="flex_10" ref="flex_10" class="flex_10">
                  <text-component
                    id="text_13"
                    ref="text_13"
                    class="text_13"
                    text="水利枢纽工程"
                  />
                  <tag-component
                    id="tag_5"
                    ref="tag_5"
                    class="tag_5"
                    type="success"
                    tagText="进行中"
                  />
                </flex-component>
                <flex-component id="flex_11" ref="flex_11" class="flex_11">
                  <text-component
                    id="text_14"
                    ref="text_14"
                    class="text_14"
                    text="监控点："
                  />
                  <text-component
                    id="text_15"
                    ref="text_15"
                    class="text_15"
                    text="10个"
                  />
                </flex-component>
              </normal-component>
            </normal-component>
            <template #operateButtonBox>
              <button-component
                plain
                type="success"
                icon=""
                compSize="default"
                buttonText="新增"
              />
            </template>
          </card-component>
        </normal-component>
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="GIS地图"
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
            <template #operateButtonBox>
              <button-component
                plain
                type="primary"
                icon=""
                compSize="default"
                buttonText="定位"
              />
              <button-component
                plain
                type="primary"
                icon=""
                compSize="default"
                buttonText="搜索"
              />
            </template>
          </card-component>
        </normal-component>
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <card-component
            id="card_4"
            class="card_4"
            shadow="always"
            title="视频监控"
            headerColor="#000"
            :headerShow="true"
          >
            <flex-component id="flex_12" ref="flex_12" class="flex_12">
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="监控画面区域"
              />
            </flex-component>
            <template #operateButtonBox>
              <button-component
                plain
                type="success"
                icon=""
                compSize="default"
                buttonText="切换"
              />
            </template>
          </card-component>
          <card-component
            id="card_5"
            class="card_5"
            shadow="always"
            title="影像对比"
            headerColor="#000"
            :headerShow="true"
          >
            <flex-component id="flex_13" ref="flex_13" class="flex_13">
              <flex-component id="flex_14" ref="flex_14" class="flex_14">
                <text-component
                  id="text_17"
                  ref="text_17"
                  class="text_17"
                  text="历史影像"
                />
              </flex-component>
              <flex-component id="flex_15" ref="flex_15" class="flex_15">
                <text-component
                  id="text_18"
                  ref="text_18"
                  class="text_18"
                  text="当前影像"
                />
              </flex-component>
            </flex-component>
            <template #operateButtonBox>
              <button-component
                plain
                type="warning"
                icon=""
                compSize="default"
                buttonText="对比"
              />
            </template>
          </card-component>
        </normal-component>
      </flex-component>
      <card-component
        id="card_6"
        class="card_6"
        shadow="always"
        title="现场核查问题"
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
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table1Select"
            @select-all="table1SelectAll"
            :stripe="true"
            :border="true"
            max-height="300"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="projectName"
              label="项目名称"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="problemType"
              label="问题类型"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <component
                  :is="$tableUtils.setTableColumnCompName('tagText')"
                  :style="$tableUtils.setConfigureComponentStyle('center')"
                  :configObject="table1CustomData.problemType.configData"
                  :filterArray="table1CustomData.problemType.filterData"
                  :columnValue="scope.row.problemType"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="description"
              label="问题描述"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="status"
              label="处理状态"
              width=""
              minWidth="120"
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
            <el-table-column
              prop="reportTime"
              label="上报时间"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="186"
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
                  <button-component
                    icon=""
                    type="success"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="处理"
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
        <template #operateButtonBox>
          <button-component
            plain
            type="danger"
            icon=""
            compSize="default"
            buttonText="上报问题"
          />
        </template>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./ConstructionStatus";
import mixinConfig from "./ConstructionStatusConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "ConstructionStatus",
  components: {},
  data() {
    return {
      modelOption: {},
      table1List: [
        {
          description: "施工现场安全防护措施不到位",
          id: "swgLCz",
          projectName: "城市轨道交通项目",
          problemType: "safety",
          status: "pending",
          reportTime: "2024-01-15 10:30",
        },
        {
          description: "部分路段混凝土强度不达标",
          id: "NVYKDd",
          projectName: "高速公路建设项目",
          problemType: "quality",
          status: "processing",
          reportTime: "2024-01-15 09:15",
        },
        {
          description: "工程进度滞后于计划15天",
          id: "mGJsri",
          projectName: "桥梁改造工程",
          problemType: "progress",
          status: "resolved",
          reportTime: "2024-01-14 16:45",
        },
        {
          description: "夜间施工照明不足",
          id: "jBDnXA",
          projectName: "市政道路工程",
          problemType: "safety",
          status: "pending",
          reportTime: "2024-01-14 14:20",
        },
        {
          description: "防水层施工质量存在问题",
          id: "CsbTju",
          projectName: "水利枢纽工程",
          problemType: "quality",
          status: "processing",
          reportTime: "2024-01-14 11:00",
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
        problemType: {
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
              tagName: "安全隐患",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "safety",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "质量问题",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "quality",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "进度滞后",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "progress",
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
              tagName: "待处理",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "pending",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "处理中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已解决",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "resolved",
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
    .card_1 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .flex_1 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_2 {
        flex: 0 0 25%;
        box-sizing: border-box;
        .card_2 {
          box-sizing: border-box;
          height: 600px;
          .normal_3 {
            overflow-x: auto;
            box-sizing: border-box;
            overflow-y: auto;
            overflow: auto;
            height: 100%;
            .normal_4 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_2 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_1 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .flex_3 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_2 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  color: #909399;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                }
                .text_3 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
              }
            }
            .normal_5 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_4 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_4 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .flex_5 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_5 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  color: #909399;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                }
                .text_6 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
              }
            }
            .normal_6 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_6 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_7 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_3 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .flex_7 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_8 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  color: #909399;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                }
                .text_9 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
              }
            }
            .normal_7 {
              padding: 10px;
              box-sizing: border-box;
              border-bottom: 1px solid #ebeef5;
              .flex_8 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_10 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_4 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .flex_9 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_11 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  color: #909399;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                }
                .text_12 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
              }
            }
            .normal_8 {
              padding: 10px;
              box-sizing: border-box;
              .flex_10 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_13 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #333333;
                  font-weight: bold;
                  display: flex;
                }
                .tag_5 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
              .flex_11 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_14 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  color: #909399;
                  display: flex;
                  font-size: 14px;
                  box-sizing: border-box;
                }
                .text_15 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
              }
            }
          }
        }
      }
      .normal_9 {
        flex: 1;
        box-sizing: border-box;
        .card_3 {
          box-sizing: border-box;
          height: 600px;
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 100%;
          }
        }
      }
      .normal_10 {
        flex: 0 0 25%;
        box-sizing: border-box;
        .card_4 {
          margin: 0px 0px 20px 0px;
          box-sizing: border-box;
          margin-bottom: 20px;
          height: 290px;
          .flex_12 {
            background-color: #000;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            justify-content: center;
            height: 100%;
            .text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #fff;
              display: flex;
            }
          }
        }
        .card_5 {
          box-sizing: border-box;
          height: 290px;
          .flex_13 {
            flex-wrap: nowrap;
            display: flex;
            gap: 10px;
            box-sizing: border-box;
            justify-content: flex-start;
            height: 100%;
            .flex_14 {
              background-color: #f5f7fa;
              align-items: center;
              flex-wrap: nowrap;
              flex: 1;
              display: flex;
              box-sizing: border-box;
              justify-content: center;
              .text_17 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                display: flex;
              }
            }
            .flex_15 {
              background-color: #f5f7fa;
              align-items: center;
              flex-wrap: nowrap;
              flex: 1;
              display: flex;
              box-sizing: border-box;
              justify-content: center;
              .text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                display: flex;
              }
            }
          }
        }
      }
    }
    .card_6 {
      box-sizing: border-box;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
  }
}
</style>
