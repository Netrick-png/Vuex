<template>
  <v-row justify="center">
    <v-col cols="12" md="8" lg="6">
      
      <!-- Settings Header -->
      <v-card class="mb-6 mt-4" elevation="3" rounded="xl">
        <v-card-item class="bg-primary">
          <v-card-title class="text-h4 text-white text-center py-4">
            <v-icon icon="mdi-cog" size="36" color="white" class="mr-2"></v-icon>
            Настройки
          </v-card-title>
        </v-card-item>
      </v-card>

      <!-- Data Management -->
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

      <!-- About -->
      <v-card rounded="xl" elevation="2">
        <v-card-title class="pa-4">
          <v-icon icon="mdi-information" class="mr-2"></v-icon>
          О приложении
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-4">
          <div class="text-center">
            <div class="text-h6 mt-2">Трекер привычек</div>
            <div class="text-caption text-grey mt-1">Версия 1.1</div>
            <div class="text-body-2 mt-4">
              Развивайте полезные и неполезные привычки каждый день!
            </div>
          </div>
        </v-card-text>
      </v-card>
      
    </v-col>
  </v-row>
</template>

<script setup>
import { ref } from 'vue'

const fileInput = ref(null)

const exportData = () => {
  const habits = localStorage.getItem('habits_vite')
  const data = {
    habits: habits ? JSON.parse(habits) : [],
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
        localStorage.setItem('habits_vite', JSON.stringify(data.habits))
        alert('Данные успешно импортированы! Обновите страницу.')
        window.location.reload()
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
    localStorage.removeItem('habits_vite')
    alert('Все данные удалены! Обновите страницу.')
    window.location.reload()
  }
}
</script>