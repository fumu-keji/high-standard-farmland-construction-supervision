<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="进度跟踪"
        headerColor="#000"
        :headerShow="true"
      >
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
                text="在建项目数"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="156"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="正常进度项目数"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="128"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="滞后项目数"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="28"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="关键节点完成率"
              />
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="82.5%"
                />
              </normal-component>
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
            <span class="search-label" style="width: 75px"> 进度状态 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 250px"
              placeholder="请选择进度状态"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 滞后天数 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 250px"
              placeholder="请选择滞后天数"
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
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="项目进度甘特图"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <custom-1 class="custom_1" />
            </normal-component>
          </card-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="项目列表"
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
                  minWidth="200"
                  align="left"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="planProgress"
                  label="计划进度"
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
                      :configObject="table1CustomData.planProgress.configData"
                      :filterArray="table1CustomData.planProgress.filterData"
                      :columnValue="scope.row.planProgress"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="actualProgress"
                  label="实际进度"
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
                      :configObject="table1CustomData.actualProgress.configData"
                      :filterArray="table1CustomData.actualProgress.filterData"
                      :columnValue="scope.row.actualProgress"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="delayDays"
                  label="滞后天数"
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
                      :configObject="table1CustomData.delayDays.configData"
                      :filterArray="table1CustomData.delayDays.filterData"
                      :columnValue="scope.row.delayDays"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="keyNodeStatus"
                  label="关键节点状态"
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
                      :configObject="table1CustomData.keyNodeStatus.configData"
                      :filterArray="table1CustomData.keyNodeStatus.filterData"
                      :columnValue="scope.row.keyNodeStatus"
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
                        buttonText="更新进度"
                      />
                      <button-component
                        icon=""
                        type="info"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="查看详情"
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
                :page-sizes="[10, 20, 50]"
                v-model:current-page="table1PageNumber"
              >
              </el-pagination>
            </div>
          </card-component>
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="进度更新"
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
              label="完成百分比"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入完成百分比',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入完成百分比"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="当前阶段"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择当前阶段',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择当前阶段"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="关键节点状态"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择关键节点状态',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择关键节点状态"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="现场照片"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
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
import mixin from "./ProgressTracking";
import mixinConfig from "./ProgressTrackingConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "ProgressTracking",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        select_2: "",
        select_1: "",
      },
      dialog1Flag: false,
      table1List: [
        {
          actualProgress: "70%",
          planProgress: "75%",
          keyNodeStatus: "已完成",
          name: "城市商业综合体建设项目",
          delayDays: "0",
          id: "GokSix",
        },
        {
          actualProgress: "50%",
          planProgress: "60%",
          keyNodeStatus: "进行中",
          name: "住宅小区二期工程",
          delayDays: "5",
          id: "shOEFu",
        },
        {
          actualProgress: "78%",
          planProgress: "80%",
          keyNodeStatus: "已完成",
          name: "工业园区基础设施改造",
          delayDays: "2",
          id: "laEgDx",
        },
        {
          actualProgress: "30%",
          planProgress: "45%",
          keyNodeStatus: "已逾期",
          name: "市政道路扩建工程",
          delayDays: "10",
          id: "bXuPTE",
        },
        {
          actualProgress: "85%",
          planProgress: "90%",
          keyNodeStatus: "进行中",
          name: "学校教学楼新建项目",
          delayDays: "5",
          id: "Pcbute",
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
        actualProgress: {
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
              tagName: "70%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "70%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "50%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "50%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "78%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "78%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "30%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "30%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "85%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "85%",
            },
          ],
        },
        planProgress: {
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
              tagName: "75%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "75%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "60%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "60%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "80%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "80%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "45%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "45%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "90%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "90%",
            },
          ],
        },
        keyNodeStatus: {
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
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已完成",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "进行中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已逾期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "已逾期",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已完成",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "进行中",
            },
          ],
        },
        delayDays: {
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
              value: "0",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "5天",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "5",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "10天",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "10",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "15天",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "15",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "2天",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "2",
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
    .card_3 {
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
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_2 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_3 {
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
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_5 {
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
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_6 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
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
            margin-right: 15px;
            width: 40px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 40px;
          }
          .normal_8 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_9 {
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
        .select_1 {
          box-sizing: border-box;
        }
        .select_2 {
          box-sizing: border-box;
        }
      }
      .flex_8 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          width: 100%;
          box-sizing: border-box;
          border-radius: 4px;
          .normal_10 {
            width: 100%;
            box-sizing: border-box;
            height: 350px;
            .custom_1 {
              width: 100%;
              box-sizing: border-box;
              height: 100%;
            }
          }
        }
        .card_2 {
          width: 100%;
          box-sizing: border-box;
          border-radius: 4px;
          flex: 1;
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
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
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
