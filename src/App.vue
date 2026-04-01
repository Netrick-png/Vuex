<template>
  <v-app>
    <v-main>
      <v-container fluid class="bg-grey-lighten-4" style="min-height: 100vh;">
        <v-row justify="center">
          <v-col cols="12" md="8" lg="6">
            
            <!-- Header -->
            <v-card class="mb-6 mt-4" elevation="3" rounded="xl">
              <v-card-item class="bg-primary">
                <v-card-title class="text-h4 text-white text-center py-4">
                  <v-icon icon="mdi-checkbox-marked-circle-outline" size="36" color="white" class="mr-2"></v-icon>
                  Трекер привычек
                </v-card-title>
                <v-card-subtitle class="text-center text-white text-opacity-90">
                  Развивайте полезные и неполезные привычки каждый день
                </v-card-subtitle>
              </v-card-item>
            </v-card>

            <!-- Habit Form -->
            <v-card class="mb-6" rounded="xl" elevation="2">
              <v-card-text class="pt-4">
                <v-form @submit.prevent="addHabit">
                  <v-row dense>
                    <v-col cols="12" sm="9">
                      <v-text-field
                        v-model="newHabitName"
                        label="Название привычки"
                        placeholder="Например: пресс качат, бегит и анжуманя"
                        variant="outlined"
                        clearable
                        prepend-inner-icon="mdi-plus-circle-outline"
                        hide-details="auto"
                        :error-messages="errorMessage"
                        @input="errorMessage = ''"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                      <v-btn
                        type="submit"
                        color="primary"
                        block
                        height="56"
                        class="text-none"
                      >
                        <v-icon start icon="mdi-plus"></v-icon>
                        Добавить
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-form>
              </v-card-text>
            </v-card>

            <!-- Statistics -->
            <v-row class="mb-6">
              <v-col cols="12" sm="4">
                <v-card rounded="xl" elevation="2" class="text-center stat-card">
                  <v-card-text class="pa-4">
                    <v-icon icon="mdi-format-list-checkbox" size="40" color="primary" class="mb-2"></v-icon>
                    <div class="text-caption text-medium-emphasis mb-1">Всего привычек</div>
                    <div class="text-h2 font-weight-bold">{{ habits.length }}</div>
                  </v-card-text>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="4">
                <v-card rounded="xl" elevation="2" class="text-center stat-card">
                  <v-card-text class="pa-4">
                    <v-icon icon="mdi-check-circle" size="40" color="success" class="mb-2"></v-icon>
                    <div class="text-caption text-medium-emphasis mb-1">Выполнено сегодня</div>
                    <div class="text-h2 font-weight-bold" :class="{ 'text-success': isPerfect }">
                      {{ completedTodayCount }}
                    </div>
                  </v-card-text>
                </v-card>
              </v-col>
              
              <v-col cols="12" sm="4">
                <v-card rounded="xl" elevation="2" class="text-center stat-card">
                  <v-card-text class="pa-4">
                    <v-icon icon="mdi-chart-donut" size="40" color="info" class="mb-2"></v-icon>
                    <div class="text-caption text-medium-emphasis mb-1">Прогресс</div>
                    <div class="text-h2 font-weight-bold">{{ completionRate }}%</div>
                    <v-progress-linear
                      :model-value="completionRate"
                      color="primary"
                      height="8"
                      rounded
                      class="mt-3"
                    ></v-progress-linear>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>

            <!-- Habits List -->
            <v-card rounded="xl" elevation="2">
              <v-card-title class="px-4 pt-4 pb-0 d-flex justify-space-between align-center">
                <span class="text-h6">Мои привычки</span>
                <v-btn
                  v-if="habits.length > 0"
                  variant="text"
                  color="error"
                  size="small"
                  prepend-icon="mdi-delete-sweep"
                  @click="clearAllHabits"
                  class="text-none"
                >
                  Очистить все
                </v-btn>
              </v-card-title>
              
              <v-divider class="mx-4 mt-2"></v-divider>
              
              <v-card-text class="pa-0">
                <transition-group name="fade" tag="div">
                  <v-list v-if="habits.length > 0" class="py-0">
                    <v-list-item
                      v-for="habit in habits"
                      :key="habit.id"
                      class="habit-card"
                      :class="{ 'border-bottom': habits.indexOf(habit) !== habits.length - 1 }"
                    >
                      <template v-slot:prepend>
                        <v-checkbox
                          :model-value="habit.completed"
                          @update:model-value="toggleHabit(habit.id)"
                          color="primary"
                          hide-details
                          density="compact"
                        ></v-checkbox>
                      </template>

                      <v-list-item-title class="d-flex flex-column">
                        <span :class="{ 'completed-habit': habit.completed }" class="text-body-1 font-weight-medium">
                          {{ habit.name }}
                        </span>
                        <span class="text-caption text-grey mt-1">
                          Добавлено: {{ formatDate(habit.createdAt) }}
                        </span>
                      </v-list-item-title>

                      <template v-slot:append>
                        <v-btn
                          icon="mdi-delete-outline"
                          variant="text"
                          color="grey"
                          size="small"
                          @click="deleteHabit(habit.id)"
                        ></v-btn>
                      </template>
                    </v-list-item>
                  </v-list>
                  
                  <v-card v-else class="text-center py-8 bg-transparent" flat>
                    <v-icon icon="mdi-clipboard-text-off-outline" size="64" color="grey-lighten-2" class="mb-3"></v-icon>
                    <v-card-title class="text-h6 text-grey">Нет привычек</v-card-title>
                    <v-card-text class="text-grey">
                      Добавьте свою первую привычку,<br>чтобы начать отслеживать прогресс!
                    </v-card-text>
                  </v-card>
                </transition-group>
              </v-card-text>
            </v-card>
            
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const habits = ref([])
const newHabitName = ref('')
const errorMessage = ref('')

const loadHabits = () => {
  const saved = localStorage.getItem('habits_vite')
  if (saved) {
    try {
      habits.value = JSON.parse(saved)
    } catch (e) {
      console.error('Ошибка загрузки', e)
      habits.value = []
    }
  }
}

const saveHabits = () => {
  localStorage.setItem('habits_vite', JSON.stringify(habits.value))
}

const addHabit = () => {
  const name = newHabitName.value.trim()
  if (!name) {
    errorMessage.value = 'Введите название привычки'
    return
  }
  
  const newHabit = {
    id: Date.now(),
    name: name,
    completed: false,
    createdAt: new Date().toISOString(),
  }
  habits.value.push(newHabit)
  saveHabits()
  newHabitName.value = ''
  errorMessage.value = ''
}

const toggleHabit = (id) => {
  const habit = habits.value.find(h => h.id === id)
  if (habit) {
    habit.completed = !habit.completed
    saveHabits()
  }
}

const deleteHabit = (id) => {
  habits.value = habits.value.filter(h => h.id !== id)
  saveHabits()
}

const clearAllHabits = () => {
  if (confirm('Вы уверены, что хотите удалить все привычки?')) {
    habits.value = []
    saveHabits()
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const habitDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  

  const diffTime = today - habitDate
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    return 'сегодня'
  } else if (diffDays === 1) {
    return 'вчера'
  } else if (diffDays < 7) {
    return `${diffDays} дня назад`
  } else {
    return date.toLocaleDateString('ru-RU')
  }
}

const completedTodayCount = computed(() => {
  return habits.value.filter(habit => habit.completed).length
})

const completionRate = computed(() => {
  if (habits.value.length === 0) return 0
  return Math.round((completedTodayCount.value / habits.value.length) * 100)
})

const isPerfect = computed(() => {
  return habits.value.length > 0 && completedTodayCount.value === habits.value.length
})

onMounted(() => {
  loadHabits()
})
</script>

<style scoped>
.stat-card {
  transition: all 0.3s ease;
  height: 100%;
  min-height: 160px;
  display: flex;
  align-items: center;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.habit-card {
  transition: all 0.2s ease;
  padding: 8px 0;
}

.habit-card:hover {
  transform: translateX(4px);
  background-color: rgba(0, 0, 0, 0.02);
}

.border-bottom {
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.completed-habit {
  text-decoration: line-through;
  opacity: 0.7;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>