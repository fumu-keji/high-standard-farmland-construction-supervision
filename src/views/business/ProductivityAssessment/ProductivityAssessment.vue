<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="产能评估"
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
                text="项目区总数"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="156"
                />
                <text-component
                  id="text_4"
                  ref="text_4"
                  class="text_4"
                  text="个"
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
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="平均亩产"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_6"
                  ref="text_6"
                  class="text_6"
                  text="1,256"
                />
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="公斤/亩"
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
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837581582374.png"
            />
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="产能提升率"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="23.5"
                />
                <text-component
                  id="text_10"
                  ref="text_10"
                  class="text_10"
                  text="%"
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
              src="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-04-28/8293837839532070.png"
            />
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="投资效益比"
              />
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <text-component
                  id="text_12"
                  ref="text_12"
                  class="text_12"
                  text="1:3.8"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 年份 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 200px"
              placeholder="请选择年份"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 区域 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 200px"
              placeholder="请选择区域"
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
              placeholder="请输入项目名称"
              style="width: 250px"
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
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="产量对比图"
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
            title="详细数据"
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
                  prop="yield"
                  label="产量(吨)"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="perYield"
                  label="亩产(公斤)"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="increaseRate"
                  label="提升率"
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
                      :configObject="table1CustomData.increaseRate.configData"
                      :filterArray="table1CustomData.increaseRate.filterData"
                      :columnValue="scope.row.increaseRate"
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
                        type="warning"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="编辑"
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
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="产量数据录入"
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
              label="项目名称"
              prop="input_2"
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
              label="种植面积"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入种植面积',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入种植面积（亩）"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="总产量"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入总产量',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入总产量（吨）"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="统计年份"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择统计年份',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  type="year"
                  format="YYYY"
                  valueFormat="YYYY"
                  placeholder="请选择年份"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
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
import mixin from "./ProductivityAssessment";
import mixinConfig from "./ProductivityAssessmentConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "ProductivityAssessment",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        date_picker_1: "",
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
          area: 5000,
          perYield: 1256,
          increaseRate: "high",
          yield: 6280,
          id: "ScouUz",
          projectName: "高标准农田建设项目A",
          region: "华东地区",
          status: "completed",
        },
        {
          area: 3500,
          perYield: 1150,
          increaseRate: "medium",
          yield: 4025,
          id: "dxevRP",
          projectName: "农田水利改造项目B",
          region: "华南地区",
          status: "completed",
        },
        {
          area: 4200,
          perYield: 1150,
          increaseRate: "medium",
          yield: 4830,
          id: "chXUds",
          projectName: "土地整治项目C",
          region: "华北地区",
          status: "processing",
        },
        {
          area: 2800,
          perYield: 1050,
          increaseRate: "low",
          yield: 2940,
          id: "AieLsI",
          projectName: "农业综合开发项目D",
          region: "西南地区",
          status: "processing",
        },
        {
          area: 6000,
          perYield: 1300,
          increaseRate: "high",
          yield: 7800,
          id: "AHWKMc",
          projectName: "现代农业示范区E",
          region: "华东地区",
          status: "completed",
        },
        {
          area: 3200,
          perYield: 1200,
          increaseRate: "medium",
          yield: 3840,
          id: "ikeEFr",
          projectName: "生态农业项目F",
          region: "华南地区",
          status: "planning",
        },
        {
          area: 4500,
          perYield: 1300,
          increaseRate: "high",
          yield: 5850,
          id: "xXLyQi",
          projectName: "智慧农业项目G",
          region: "华北地区",
          status: "processing",
        },
        {
          area: 3800,
          perYield: 1100,
          increaseRate: "low",
          yield: 4180,
          id: "SjmZok",
          projectName: "绿色农业项目H",
          region: "西南地区",
          status: "completed",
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
        increaseRate: {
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
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "completed",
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
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "规划中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "planning",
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
              display: flex;
            }
            .normal_3 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_3 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_4 {
                margin: 0px 0px 0px 8px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 8px;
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_5 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_5 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_6 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_7 {
                margin: 0px 0px 0px 8px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 8px;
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_6 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_9 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_10 {
                margin: 0px 0px 0px 8px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 8px;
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_8 {
            box-sizing: border-box;
            .text_11 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_9 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_12 {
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
      .flex_8 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          width: 100%;
          box-sizing: border-box;
          height: 400px;
          .normal_10 {
            box-sizing: border-box;
            height: 100%;
            .custom_1 {
              width: 100%;
              box-sizing: border-box;
              height: 320px;
            }
          }
        }
        .card_2 {
          width: 100%;
          box-sizing: border-box;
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
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
