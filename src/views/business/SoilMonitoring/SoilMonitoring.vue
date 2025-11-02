<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="地力检测"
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
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="监测点总数"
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
          </flex-component>
        </normal-component>
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="平均地力等级"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="3.2"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </normal-component>
        <normal-component id="normal_8" ref="normal_8" class="normal_8">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="预警点数"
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
                  text="38"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </normal-component>
        <normal-component id="normal_11" ref="normal_11" class="normal_11">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="提升建议数"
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
                  text="156"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </normal-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 区域 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 200px"
            placeholder="请选择区域"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 地力等级 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 200px"
            placeholder="请选择地力等级"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 搜索 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入监测点名称"
            style="width: 200px"
            v-model="modelOption.input_1"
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
      <flex-component id="flex_7" ref="flex_7" class="flex_7">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="监测点分布"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_14" ref="normal_14" class="normal_14">
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="地力变化趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_15" ref="normal_15" class="normal_15">
            <custom-1 class="custom_1" />
          </normal-component>
        </card-component>
      </flex-component>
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
          max-height="400"
        >
          <!-- 表格列 -->
          <el-table-column
            prop="name"
            label="监测点名称"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="region"
            label="所属区域"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="soilMoisture"
            label="土壤墒情(%)"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="fertility"
            label="肥力指数"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="level"
            label="地力等级"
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
                :configObject="table1CustomData.level.configData"
                :filterArray="table1CustomData.level.filterData"
                :columnValue="scope.row.level"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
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
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="258"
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
                  buttonText="查看详情"
                />
                <button-component
                  icon=""
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="生成建议"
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
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="地力数据录入"
        v-model:dialogVisible="dialog1Flag"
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
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="监测点名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入监测点名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入监测点名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="所属区域"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择所属区域',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择所属区域"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="土壤墒情(%)"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入土壤墒情',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入土壤墒情"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="肥力指数"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入肥力指数',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入肥力指数"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="地力等级"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择地力等级',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择地力等级"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./SoilMonitoring";
import mixinConfig from "./SoilMonitoringConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "SoilMonitoring",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        input_4: "",
        select_1: "",
      },
      dialog1Flag: false,
      table1List: [
        {
          soilMoisture: 65.5,
          level: "二级",
          fertility: 78.2,
          name: "监测点A001",
          id: "BlkrzY",
          region: "东部地区",
          status: "normal",
        },
        {
          soilMoisture: 45.3,
          level: "三级",
          fertility: 62.1,
          name: "监测点A002",
          id: "IySLYQ",
          region: "西部地区",
          status: "warning",
        },
        {
          soilMoisture: 72.8,
          level: "一级",
          fertility: 85.6,
          name: "监测点A003",
          id: "aCtFXI",
          region: "南部地区",
          status: "normal",
        },
        {
          soilMoisture: 38.2,
          level: "四级",
          fertility: 48.5,
          name: "监测点A004",
          id: "XSzLFJ",
          region: "北部地区",
          status: "danger",
        },
        {
          soilMoisture: 68.9,
          level: "二级",
          fertility: 76.3,
          name: "监测点A005",
          id: "aRrMpS",
          region: "东部地区",
          status: "normal",
        },
        {
          soilMoisture: 52.1,
          level: "三级",
          fertility: 68.7,
          name: "监测点A006",
          id: "fhRHPv",
          region: "西部地区",
          status: "warning",
        },
        {
          soilMoisture: 75.6,
          level: "一级",
          fertility: 82.4,
          name: "监测点A007",
          id: "JPvBTX",
          region: "南部地区",
          status: "normal",
        },
        {
          soilMoisture: 41.8,
          level: "四级",
          fertility: 55.2,
          name: "监测点A008",
          id: "pzPAnU",
          region: "北部地区",
          status: "danger",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 8,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        level: {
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
              tagName: "一级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "一级",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "二级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "二级",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "三级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "三级",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "四级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "四级",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "五级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "五级",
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
              tagName: "正常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "normal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "预警",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "warning",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "danger",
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
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
      }
    },
  },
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
    .card_3 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .normal_2 {
        width: calc(25% - 15px);
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        .flex_3 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_1 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_3 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_4 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_3 {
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
      .normal_5 {
        padding: 20px;
        margin: 0px 0px 0px 20px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-left: 20px;
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_2 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_6 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_5 {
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
      .normal_8 {
        padding: 20px;
        margin: 0px 0px 0px 20px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-left: 20px;
        .flex_5 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_3 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_9 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_10 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_7 {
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
      .normal_11 {
        padding: 20px;
        margin: 0px 0px 0px 20px;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-left: 20px;
        .flex_6 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .image_4 {
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_12 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_13 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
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
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      .select_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
      .input_1 {
        box-sizing: border-box;
      }
    }
    .flex_7 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_1 {
        margin-right: 20px;
        width: 50%;
        margin: 0px 20px 0px 0px;
        box-sizing: border-box;
        height: 400px;
        .normal_14 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 100%;
          }
        }
      }
      .card_2 {
        width: 50%;
        box-sizing: border-box;
        height: 400px;
        .normal_15 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .table_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
