<template>
  <div class="hot-topics-page">
    <div class="hot-topics-container">
      <div class="page-header">
        <h1 class="page-title">热门主题</h1>
        <p class="page-subtitle">发现更多精彩内容</p>
      </div>
      
      <div class="topics-grid">
        <div 
          class="topic-card" 
          v-for="(topic, index) in hotTopics" 
          :key="index"
          @click="viewTopic(topic.name)"
        >
          <div class="topic-icon" :style="{ background: getTopicColor(index) }">
            <i class="el-icon-collection-tag"></i>
          </div>
          <div class="topic-info">
            <h3 class="topic-name">{{ topic.name }}</h3>
            <p class="topic-stats">
              <span class="topic-articles">
                <i class="el-icon-document"></i>
                {{ getRandomArticles() }} 篇文章
              </span>
              <span class="topic-followers">
                <i class="el-icon-user"></i>
                {{ getRandomFollowers() }} 人关注
              </span>
            </p>
          </div>
          <div class="topic-action">
            <el-button type="text" class="enter-btn">
              进入 <i class="el-icon-arrow-right"></i>
            </el-button>
          </div>
        </div>
      </div>
      
      <div class="load-more" v-if="hasMore">
        <el-button type="primary" round @click="loadMore" :loading="loading">
          加载更多
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HotTopicsPage',
  data() {
    return {
      hotTopics: [],
      page: 1,
      limit: 12,
      hasMore: true,
      loading: false,
      topicColors: [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
        'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
        'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
      ]
    }
  },
  created() {
    this.loadHotTopics()
  },
  methods: {
    loadHotTopics() {
      this.loading = true
      
      this.$axios.get('/hot-topics', {
        params: {
          page: this.page,
          limit: this.limit
        }
      }).then(res => {
        this.loading = false
        if (res && res.success && res.data) {
          const newTopics = (res.data.rows || []).map((topic, index) => ({
            ...topic,
            articles: this.getRandomArticles(),
            followers: this.getRandomFollowers()
          }))
          this.hotTopics = [...this.hotTopics, ...newTopics]
          this.hasMore = res.data.hasMore || false
        }
      }).catch(err => {
        this.loading = false
        console.error('加载热门主题失败:', err)
      })
    },
    loadMore() {
      this.page++
      this.loadHotTopics()
    },
    getTopicColor(index) {
      return this.topicColors[index % this.topicColors.length]
    },
    getRandomArticles() {
      return Math.floor(Math.random() * 50000) + 1000
    },
    getRandomFollowers() {
      return Math.floor(Math.random() * 500000) + 10000
    },
    viewTopic(theme) {
      this.$store.dispatch('confirmAuthor', theme)
      this.$router.push('/author')
    }
  }
}
</script>

<style scoped>
:root {
  --primary-color: #ec6149;
  --primary-light: #fef7f5;
  --text-primary: #333333;
  --text-secondary: #71777c;
  --text-muted: #969696;
  --border-color: #e8e8e8;
  --bg-light: #f7f7f7;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.12), 0 4px 10px rgba(0, 0, 0, 0.08);
  --transition-fast: 0.15s ease;
  --transition-normal: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
}

.hot-topics-page {
  width: 1100px;
  margin: 0 auto;
  padding: 32px 0 120px 0;
  box-sizing: border-box;
  min-height: calc(100vh - 64px);
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
}

.hot-topics-container {
  width: 100%;
  padding: 0 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 32px;
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.page-title {
  margin: 0 0 12px 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.page-subtitle {
  margin: 0;
  font-size: 16px;
  color: var(--text-muted);
}

.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.topic-card {
  display: flex;
  align-items: center;
  padding: 20px;
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all var(--transition-normal);
  border: 1px solid transparent;
}

.topic-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary-color);
}

.topic-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.topic-icon i {
  font-size: 24px;
  color: #ffffff;
}

.topic-info {
  flex: 1;
  min-width: 0;
}

.topic-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--transition-fast);
}

.topic-card:hover .topic-name {
  color: var(--primary-color);
}

.topic-stats {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.topic-articles,
.topic-followers {
  display: flex;
  align-items: center;
  gap: 4px;
}

.topic-action {
  flex-shrink: 0;
  margin-left: 12px;
}

.enter-btn {
  font-size: 13px;
  color: var(--text-muted);
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.topic-card:hover .enter-btn {
  color: var(--primary-color);
  background: var(--primary-light);
}

.load-more {
  text-align: center;
}

.load-more button {
  padding: 12px 48px;
  border-radius: var(--radius-xl);
  font-size: 15px;
  font-weight: 500;
  transition: all var(--transition-normal);
}

.load-more button:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

@media (max-width: 960px) {
  .topics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .topics-grid {
    grid-template-columns: 1fr;
  }
}
</style>
