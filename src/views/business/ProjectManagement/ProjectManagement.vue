<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="项目库管理"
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
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="项目总数"
              />
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="156"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="总投资额"
              />
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="8.5亿元"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="建设总面积"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="12.3万亩"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="状态分布"
              />
              <flex-component id="flex_8" ref="flex_8" class="flex_8">
                <tag-component
                  id="tag_1"
                  ref="tag_1"
                  class="tag_1"
                  compSize="small"
                  type="success"
                  tagText="立项 45"
                />
                <tag-component
                  id="tag_2"
                  ref="tag_2"
                  class="tag_2"
                  compSize="small"
                  type="warning"
                  tagText="在建 78"
                />
                <tag-component
                  id="tag_3"
                  ref="tag_3"
                  class="tag_3"
                  compSize="small"
                  type="info"
                  tagText="竣工 33"
                />
              </flex-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 项目名称 </span>
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入项目名称"
              style="width: 250px"
              v-model="modelOption.input_1"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 建设地点 </span>
            <input-component
              ref="input_2"
              id="input_2"
              class="input_2"
              placeholder="请输入建设地点"
              style="width: 250px"
              v-model="modelOption.input_2"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 建设状态 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 250px"
              placeholder="请选择建设状态"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 投资规模 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 250px"
              placeholder="请选择投资规模"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 所属区域 </span>
            <select-component
              ref="select_3"
              id="select_3"
              class="select_3"
              style="width: 250px"
              placeholder="请选择所属区域"
              :compReadonly="false"
              v-model="modelOption.select_3"
              :optionItem="select3OptionItemsList"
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
            max-height="500"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="name"
              label="项目名称"
              width=""
              minWidth="180"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="location"
              label="建设地点"
              width=""
              minWidth="150"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="scale"
              label="建设规模"
              width=""
              minWidth="120"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="investment"
              label="投资金额"
              width=""
              minWidth="120"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="status"
              label="建设状态"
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
            <el-table-column
              prop="manager"
              label="负责人"
              width=""
              minWidth="100"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="createTime"
              label="创建时间"
              width=""
              minWidth="150"
              align="left"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="272"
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
                    type="warning"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="编辑"
                  />
                  <button-component
                    icon=""
                    type="danger"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="删除"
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
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增项目"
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
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="项目名称"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入项目名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入项目名称"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="建设地点"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入建设地点',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入建设地点"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="建设规模"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入建设规模',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入建设规模"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="投资金额"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入投资金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入投资金额"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="建设单位"
              prop="input_7"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入建设单位"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="负责人"
              prop="input_8"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入负责人"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <tool-tip-dialog-component
        id="tool_tip_dialog_1"
        ref="tool_tip_dialog_1"
        class="tool_tip_dialog_1"
        width="400px"
        title="删除确认"
        confirmButtonText="删除"
        confirmButtonType="danger"
        dialogText="确定要删除该项目吗？删除后将无法恢复项目相关数据。"
        v-model:dialogVisible="toolTipDialog1Flag"
      />
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="800px"
        title="项目详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog2Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基础信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <divider-component
          id="divider_1"
          class="divider_1"
          dividerValue="前期资料"
          :style="{
            'background-color': '#969799',
          }"
        />
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="立项批复文件.pdf"
            />
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              compSize="small"
              buttonText="预览"
              :plain="true"
            />
            <button-component
              id="button_2"
              ref="button_2"
              class="button_2"
              type="success"
              compSize="small"
              buttonText="下载"
              :plain="true"
            />
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="设计方案.docx"
            />
            <button-component
              id="button_3"
              ref="button_3"
              class="button_3"
              compSize="small"
              buttonText="预览"
              :plain="true"
            />
            <button-component
              id="button_4"
              ref="button_4"
              class="button_4"
              type="success"
              compSize="small"
              buttonText="下载"
              :plain="true"
            />
          </flex-component>
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="招标文件.pdf"
            />
            <button-component
              id="button_5"
              ref="button_5"
              class="button_5"
              compSize="small"
              buttonText="预览"
              :plain="true"
            />
            <button-component
              id="button_6"
              ref="button_6"
              class="button_6"
              type="success"
              compSize="small"
              buttonText="下载"
              :plain="true"
            />
          </flex-component>
        </normal-component>
        <divider-component
          id="divider_2"
          class="divider_2"
          dividerValue="空间位置"
          :style="{
            'background-color': '#969799',
          }"
        />
        <map-component
          id="map_1"
          class="map_1"
          ref="map_1"
          :mapAttribute="map1Mapattribute"
          :baseLayer="map1BaseLayer"
        />
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./ProjectManagement";
import mixinConfig from "./ProjectManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "ProjectManagement",
  components: {},
  data() {
    return {
      modelOption: {
        input_5: "",
        input_6: "",
        select_3: "",
        input_7: "",
        input_8: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        input_4: "",
        select_1: "",
      },
      dialog2Flag: false,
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
      descriptions1DescriptionsData: {
        XiangMuMingCheng2: "高标准农田建设项目A",
        FuZeRen7: "张三",
        TouZiJinE5: "800万元",
        JianSheGuiMo4: "5000亩",
        JianSheDanWei6: "武汉市农业局",
        XiangMuBianHao1: "P202401001",
        JianSheZhuangTai8: "在建",
        JianSheDiDian3: "湖北省武汉市",
      },
      toolTipDialog1Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          manager: "张三",
          scale: "5000亩",
          investment: "800万元",
          createTime: "2024-01-15",
          name: "高标准农田建设项目A",
          location: "湖北省武汉市",
          id: "CGTFmc",
          status: "building",
        },
        {
          manager: "李四",
          scale: "3500亩",
          investment: "600万元",
          createTime: "2024-01-20",
          name: "高标准农田建设项目B",
          location: "湖南省长沙市",
          id: "OiaoQx",
          status: "initiated",
        },
        {
          manager: "王五",
          scale: "4200亩",
          investment: "750万元",
          createTime: "2024-01-10",
          name: "高标准农田建设项目C",
          location: "河南省郑州市",
          id: "xMfcQV",
          status: "completed",
        },
        {
          manager: "赵六",
          scale: "2800亩",
          investment: "450万元",
          createTime: "2024-01-25",
          name: "高标准农田建设项目D",
          location: "江苏省南京市",
          id: "MOBQdt",
          status: "building",
        },
        {
          manager: "钱七",
          scale: "6000亩",
          investment: "950万元",
          createTime: "2024-01-30",
          name: "高标准农田建设项目E",
          location: "山东省济南市",
          id: "dTjztx",
          status: "initiated",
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
              tagName: "立项",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "initiated",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "在建",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "building",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "竣工",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "completed",
            },
          ],
        },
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
    .card_1 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .flex_1 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .flex_3 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_4 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_1 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_2 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: block;
            }
            .text_3 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_5 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_2 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_3 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: block;
            }
            .text_5 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_6 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_3 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: block;
            }
            .text_7 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_7 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_4 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_5 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: block;
            }
            .flex_8 {
              margin: 4px 0px 0px 0px;
              flex-wrap: nowrap;
              display: flex;
              gap: 8px;
              box-sizing: border-box;
              justify-content: flex-start;
              margin-top: 4px;
              .tag_1 {
                box-sizing: border-box;
                display: inline-flex;
              }
              .tag_2 {
                box-sizing: border-box;
                display: inline-flex;
              }
              .tag_3 {
                box-sizing: border-box;
                display: inline-flex;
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
        .input_1 {
          box-sizing: border-box;
        }
        .input_2 {
          box-sizing: border-box;
        }
        .select_1 {
          box-sizing: border-box;
        }
        .select_2 {
          box-sizing: border-box;
        }
        .select_3 {
          box-sizing: border-box;
        }
      }
      .table_1 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        flex: 1;
      }
    }
    .tool_tip_dialog_1 {
      width: 400px;
      box-sizing: border-box;
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_8 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .divider_1 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .normal_6 {
    padding: 10px 0;
    box-sizing: border-box;
    .flex_9 {
      padding: 8px 0;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      border-bottom: 1px solid #ebeef5;
      justify-content: flex-start;
      .text_9 {
        font-size: 14px;
        box-sizing: border-box;
        color: #333333;
        flex: 1;
        display: flex;
      }
      .button_1 {
        box-sizing: border-box;
        margin-left: 0px;
      }
      .button_2 {
        box-sizing: border-box;
        margin-left: 10px;
      }
    }
    .flex_10 {
      padding: 8px 0;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      border-bottom: 1px solid #ebeef5;
      justify-content: flex-start;
      .text_10 {
        font-size: 14px;
        box-sizing: border-box;
        color: #333333;
        flex: 1;
        display: flex;
      }
      .button_3 {
        box-sizing: border-box;
        margin-left: 0px;
      }
      .button_4 {
        box-sizing: border-box;
        margin-left: 10px;
      }
    }
    .flex_11 {
      padding: 8px 0;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_11 {
        font-size: 14px;
        box-sizing: border-box;
        color: #333333;
        flex: 1;
        display: flex;
      }
      .button_5 {
        box-sizing: border-box;
        margin-left: 0px;
      }
      .button_6 {
        box-sizing: border-box;
        margin-left: 10px;
      }
    }
  }
  .divider_2 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .map_1 {
    width: 100%;
    box-sizing: border-box;
    position: relative;
    height: 300px;
  }
}
</style>
