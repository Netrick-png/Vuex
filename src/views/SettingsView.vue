<template>
  <v-row justify="center">
    <v-col cols="12" md="8" lg="6">
      
      <v-card class="mb-6 mt-4" elevation="3" rounded="xl">
        <v-card-item class="bg-primary">
          <v-card-title class="text-h4 text-white text-center py-4">
            Настройки
          </v-card-title>
        </v-card-item>
      </v-card>

      <v-card rounded="xl" elevation="2" class="mb-6">
        <v-card-title class="pa-4">
          <v-icon icon="mdi-palette" class="mr-2"></v-icon>
          Внешний вид
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-medium">Тема оформления</div>
              <div class="text-caption text-grey">Выберите светлую или темную тему</div>
            </div>
            <v-btn-toggle 
              :model-value="currentTheme" 
              divided 
              density="compact" 
              @update:model-value="changeTheme"
            >
              <v-btn value="light">
                <v-icon icon="mdi-weather-sunny"></v-icon>
                <span class="ml-1 d-none d-sm-inline">Светлая</span>
              </v-btn>
              <v-btn value="dark">
                <v-icon icon="mdi-weather-night"></v-icon>
                <span class="ml-1 d-none d-sm-inline">Темная</span>
              </v-btn>
              <v-btn value="system">
                <v-icon icon="mdi-desktop-tower"></v-icon>
                <span class="ml-1 d-none d-sm-inline">Системная</span>
              </v-btn>
            </v-btn-toggle>
          </div>
          
          <div class="mt-4 text-caption text-grey">
            <v-icon icon="mdi-information" size="14" class="mr-1"></v-icon>
            Системная тема автоматически подстраивается под настройки вашего устройства
          </div>
        </v-card-text>
      </v-card>

      <v-card rounded="xl" elevation="2" class="mb-6">
        <v-card-title class="pa-4">
          <v-icon icon="mdi-database" class="mr-2"></v-icon>
          Управление данными
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
          <div class="d-flex justify-space-between align-center mb-4">
            <div>
              <div class="text-subtitle-1 font-weight-medium">Экспорт данных</div>
              <div class="text-caption text-grey">Сохраните свои привычки в JSON файл</div>
            </div>
            <v-btn color="primary" variant="outlined" @click="exportData">
              <v-icon start icon="mdi-export"></v-icon>
              Экспорт
            </v-btn>
          </div>
          
          <v-divider class="my-4"></v-divider>
          
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-medium">Импорт данных</div>
              <div class="text-caption text-grey">Восстановите привычки из файла</div>
            </div>
            <v-btn color="primary" variant="outlined" @click="triggerFileInput">
              <v-icon start icon="mdi-import"></v-icon>
              Импорт
            </v-btn>
            <input
              ref="fileInput"
              type="file"
              accept=".json"
              style="display: none"
              @change="importData"
            />
          </div>
          
          <v-divider class="my-4"></v-divider>
          
          <div class="d-flex justify-space-between align-center">
            <div>
              <div class="text-subtitle-1 font-weight-medium text-error">Сбросить все данные</div>
              <div class="text-caption text-grey">Удалить все привычки без возможности восстановления</div>
            </div>
            <v-btn color="error" variant="outlined" @click="resetAllData">
              <v-icon start icon="mdi-delete"></v-icon>
              Сбросить
            </v-btn>
          </div>
        </v-card-text>
      </v-card>

      <v-card rounded="xl" elevation="2">
        <v-card-title class="pa-4">
          <v-icon icon="mdi-information" class="mr-2"></v-icon>
          О приложении
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
          <div class="text-center">
            <div class="text-h6 mt-2">Трекер привычек</div>
            <div class="text-caption text-grey mt-1">Версия 1.2</div>
            <div class="text-body-2 mt-4">
              Развивайте полезные и неполезные привычки каждый день
            </div>
          </div>
        </v-card-text>
      </v-card>
      
    </v-col>
  </v-row>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useStore } from 'vuex'
import { useTheme } from 'vuetify'

const store = useStore()
const theme = useTheme()
const fileInput = ref(null)

const currentTheme = computed(() => store.getters.currentTheme)

const applyTheme = (themeName) => {
  if (themeName === 'system') {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    theme.global.name.value = isDark ? 'dark' : 'light'
  } else {
    theme.global.name.value = themeName
  }
}

const changeTheme = (newTheme) => {
  store.dispatch('setTheme', newTheme)
  applyTheme(newTheme)
}

watch(currentTheme, (newTheme) => {
  applyTheme(newTheme)
}, { immediate: true })

const setupSystemThemeListener = () => {
  const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  darkModeMediaQuery.addEventListener('change', (e) => {
    if (currentTheme.value === 'system') {
      theme.global.name.value = e.matches ? 'dark' : 'light'
    }
  })
}

const exportData = () => {
  const habits = store.getters.allHabits
  const data = {
    habits: habits,
    exportDate: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `habits_export_${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

const triggerFileInput = () => {
  fileInput.value.click()
}

const importData = (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result)
      if (data.habits && Array.isArray(data.habits)) {
        store.dispatch('importHabits', data.habits)
        alert('Данные успешно импортированы!')
      } else {
        alert('Неверный формат файла')
      }
    } catch (error) {
      alert('Ошибка при импорте данных')
    }
  }
  reader.readAsText(file)
  event.target.value = ''
}

const resetAllData = () => {
  if (confirm('Вы уверены, что хотите удалить все привычки? Это действие нельзя отменить!')) {
    store.dispatch('clearAllHabits')
    alert('Все данные удалены!')
  }
}

onMounted(() => {
  setupSystemThemeListener()
})
</script>