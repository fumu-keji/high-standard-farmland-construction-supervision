<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="绩效评估"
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
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 评估周期 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 200px"
              placeholder="请选择评估周期"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 评估对象 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 200px"
              placeholder="请选择评估对象"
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
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="各维度得分雷达图"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <custom-1 class="custom_1" />
            </normal-component>
          </card-component>
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <flex-component id="flex_5" ref="flex_5" class="flex_5">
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
                  text="综合得分"
                />
              </flex-component>
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="85.6"
              />
            </normal-component>
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <flex-component id="flex_6" ref="flex_6" class="flex_6">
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
                  text="评估等级"
                />
              </flex-component>
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="优秀"
              />
            </normal-component>
          </flex-component>
        </flex-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="区域建设水平排名"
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
                prop="rank"
                label="排名"
                width="80"
                minWidth=""
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="region"
                label="区域"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="score"
                label="综合得分"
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
                    :configObject="table1CustomData.score.configData"
                    :filterArray="table1CustomData.score.filterData"
                    :columnValue="scope.row.score"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="construction"
                label="建设水平"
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
                    :configObject="table1CustomData.construction.configData"
                    :filterArray="table1CustomData.construction.filterData"
                    :columnValue="scope.row.construction"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="progress"
                label="完成进度"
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
                    :configObject="table1CustomData.progress.configData"
                    :filterArray="table1CustomData.progress.filterData"
                    :columnValue="scope.row.progress"
                  />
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
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Document"
            buttonText="生成评估报告"
          />
          <button-component
            id="button_2"
            ref="button_2"
            class="button_2"
            type="success"
            icon="Lightbulb"
            buttonText="改进建议"
          />
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="指标权重配置"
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
              ref="input_1"
              id="input_1"
              class="input_1"
              label-width="140px"
              label="建设质量"
              prop="input_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入权重',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入权重"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="运营效率"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入权重',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入权重"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="创新能力"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入权重',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入权重"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="服务水平"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入权重',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入权重"
                  v-model="modelOption.input_4"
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
import mixin from "./PerformanceEvaluation";
import mixinConfig from "./PerformanceEvaluationConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "PerformanceEvaluation",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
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
          score: 92.5,
          rank: 1,
          construction: "high",
          progress: "completed",
          id: "DXdBLp",
          region: "华东地区",
        },
        {
          score: 88.3,
          rank: 2,
          construction: "high",
          progress: "completed",
          id: "TAkMwl",
          region: "华南地区",
        },
        {
          score: 85.6,
          rank: 3,
          construction: "medium",
          progress: "processing",
          id: "qKCwxX",
          region: "华北地区",
        },
        {
          score: 78.9,
          rank: 4,
          construction: "medium",
          progress: "processing",
          id: "gBomLE",
          region: "西部地区",
        },
        {
          score: 72.4,
          rank: 5,
          construction: "low",
          progress: "planned",
          id: "UQrjzE",
          region: "华中地区",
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
        score: {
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
              tagName: "优秀",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "良好",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中等",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待改进",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "",
            },
          ],
        },
        construction: {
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
              tagType: "primary",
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
              tagType: "warning",
              text: "",
              value: "low",
            },
          ],
        },
        progress: {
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
              tagType: "primary",
              text: "",
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "计划中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "planned",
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
        .card_1 {
          box-sizing: border-box;
          flex: 1;
          height: 400px;
          .normal_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
            .custom_1 {
              width: 100%;
              box-sizing: border-box;
              height: 320px;
            }
          }
        }
        .flex_4 {
          flex-wrap: nowrap;
          flex-direction: column;
          display: flex;
          gap: 20px;
          width: 300px;
          box-sizing: border-box;
          justify-content: flex-start;
          .normal_3 {
            padding: 20px;
            box-sizing: border-box;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
            .flex_5 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: flex-start;
              .image_1 {
                margin-right: 10px;
                width: 40px;
                margin: 0px 10px 0px 0px;
                box-sizing: border-box;
                height: 40px;
              }
              .text_2 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .text_3 {
              font-size: 28px;
              box-sizing: border-box;
              color: #409eff;
              font-weight: bold;
              display: flex;
            }
          }
          .normal_4 {
            padding: 20px;
            box-sizing: border-box;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f4fef2, #e7feee);
            .flex_6 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: flex-start;
              .image_2 {
                margin-right: 10px;
                width: 40px;
                margin: 0px 10px 0px 0px;
                box-sizing: border-box;
                height: 40px;
              }
              .text_4 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .text_5 {
              font-size: 24px;
              box-sizing: border-box;
              color: #67c23a;
              font-weight: bold;
              display: flex;
            }
          }
        }
      }
      .card_2 {
        width: 100%;
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        flex: 1;
        .table_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
      }
      .flex_7 {
        margin: auto 0px 0px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: center;
        margin-top: auto;
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
        .button_2 {
          box-sizing: border-box;
          margin-left: 0px;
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
    .input_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_2 {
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
  }
}
</style>
