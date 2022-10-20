<template>
  <p-datatable :value="data.rows" responsiveLayout="scroll" :scrollable="true" scrollHeight="400px">
    <p-column
      v-for="col of data.columns"
      :field="col.key"
      :header="col.displayName"
      :key="col.key"
      :sortable="col.sortable"
      filterDisplay="menu"
      :globalFilterFields="['text']"
      v-model:filters="filters1"
      filterField="text"
    >
      <template v-if="col.filter && col.filter === 'TextIncludes'" #filter="{filterModel}">
        <p-input type="text" v-model="filterModel.value" class="p-column-filter" placeholder="Search by name"/>
      </template>
    </p-column>
  </p-datatable>
</template>

<script lang="ts">

import { each, isNil } from 'lodash';
import { TableInput, TableColumn, TableColumnFilter } from "./table-input";
import {FilterMatchMode,FilterOperator} from 'primevue/api';

export default {
  props: {
    data: TableInput,
  },
  data() {
    return {};
  },
  created() {
    this.filters = {
    };
    each(this.data.columns, ((column: TableColumn) => {
      if (isNil(column.filter)) {
        return;
      }
      if (column.filter === TableColumnFilter.TextIncludes) {
        this.filters[column.key] = {operator: FilterOperator.AND, constraints: [{value: null, matchMode: FilterMatchMode.CONTAINS}]};
      }
    }));
    debugger
  }
};
</script>
