<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="资金管理"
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
                text="总投资额"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="5,280.00万元"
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
                id="text_4"
                ref="text_4"
                class="text_4"
                text="已拨付金额"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="3,156.80万元"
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
                id="text_6"
                ref="text_6"
                class="text_6"
                text="已使用金额"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="2,841.12万元"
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
                id="text_8"
                ref="text_8"
                class="text_8"
                text="资金使用率"
              />
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="53.8%"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 90px"> 项目名称 </span>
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
            <span class="search-label" style="width: 90px"> 资金状态 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 200px"
              placeholder="请选择资金状态"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 90px"> 支付进度 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 200px"
              placeholder="请选择支付进度"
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
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="项目资金列表"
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
              max-height="500"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="projectName"
                label="项目名称"
                width=""
                minWidth="150"
                align="left"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="totalInvestment"
                label="总投资(万元)"
                width=""
                minWidth="120"
                align="right"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="allocatedAmount"
                label="已拨付(万元)"
                width=""
                minWidth="120"
                align="right"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="usedAmount"
                label="已使用(万元)"
                width=""
                minWidth="120"
                align="right"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="usageRate"
                label="资金使用率"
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
                    :configObject="table1CustomData.usageRate.configData"
                    :filterArray="table1CustomData.usageRate.filterData"
                    :columnValue="scope.row.usageRate"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="paymentProgress"
                label="支付进度"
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
                    :configObject="table1CustomData.paymentProgress.configData"
                    :filterArray="table1CustomData.paymentProgress.filterData"
                    :columnValue="scope.row.paymentProgress"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="lastPaymentTime"
                label="最后支付时间"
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
                width="222"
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
                      buttonText="详情"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="确认使用"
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
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="资金拨付"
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
              label="拨付金额"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入拨付金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入拨付金额"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="拨付日期"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择拨付日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择拨付日期"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="拨付类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择拨付类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择拨付类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="备注"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入备注信息"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="资金使用确认"
        v-model:dialogVisible="dialog2Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="使用金额"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入使用金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入使用金额"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="使用日期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择使用日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择使用日期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="支付凭证"
              prop="file_upload_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请上传支付凭证',
                  required: true,
                },
              ]"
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
            <web-form-item-component
              ref="file_upload_2"
              id="file_upload_2"
              class="file_upload_2"
              label-width="140px"
              label="相关材料"
              prop="file_upload_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-button-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  buttonType="primary"
                  :plain="true"
                  buttonName="选择文件"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_2"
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
import mixin from "./FundManagement";
import mixinConfig from "./FundManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "FundManagement",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_2: "",
        file_upload_1: "[]",
        date_picker_1: "",
        file_upload_2: "[]",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          paymentProgress: "进行中",
          usageRate: "53.8%",
          usedAmount: "645.60",
          allocatedAmount: "800.00",
          lastPaymentTime: "2024-01-15 14:30",
          totalInvestment: "1200.00",
          id: "opFQVb",
          projectName: "智慧城市建设项目",
        },
        {
          paymentProgress: "已完成",
          usageRate: "78.2%",
          usedAmount: "469.20",
          allocatedAmount: "600.00",
          lastPaymentTime: "2024-01-10 09:15",
          totalInvestment: "850.00",
          id: "blMiYz",
          projectName: "数字政府平台升级",
        },
        {
          paymentProgress: "进行中",
          usageRate: "45.6%",
          usedAmount: "684.00",
          allocatedAmount: "900.00",
          lastPaymentTime: "2024-01-12 16:45",
          totalInvestment: "1500.00",
          id: "ATRlFL",
          projectName: "交通智能化改造",
        },
        {
          paymentProgress: "已完成",
          usageRate: "92.1%",
          usedAmount: "414.45",
          allocatedAmount: "450.00",
          lastPaymentTime: "2024-01-08 11:20",
          totalInvestment: "680.00",
          id: "wxnVcj",
          projectName: "环保监测系统",
        },
        {
          paymentProgress: "未开始",
          usageRate: "67.3%",
          usedAmount: "628.87",
          allocatedAmount: "406.80",
          lastPaymentTime: "2024-01-05 13:00",
          totalInvestment: "1050.00",
          id: "TtxCKH",
          projectName: "教育信息化平台",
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
        paymentProgress: {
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
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "进行中",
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
              tagName: "未开始",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "未开始",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "暂停",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "暂停",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "进行中",
            },
          ],
        },
        usageRate: {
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
              tagName: "53.8%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "53.8%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "78.2%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "78.2%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "45.6%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "45.6%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "92.1%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "92.1%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "67.3%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "67.3%",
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
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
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
    .card_2 {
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
      .card_1 {
        width: 100%;
        box-sizing: border-box;
        flex-direction: column;
        flex: 1;
        display: flex;
        .table_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          flex: 1;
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
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
