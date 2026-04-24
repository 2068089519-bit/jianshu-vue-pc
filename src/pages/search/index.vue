<template>
  <div class="search-page">
    <div class="search-result-container">
      <div class="search-header">
        <h2 class="search-title">
          <span class="search-keyword">{{ searchKeyword }}</span>
          <span class="search-result-count" v-if="total > 0">共找到 {{ total }} 篇相关文章</span>
          <span class="search-result-count" v-else>未找到相关文章</span>
        </h2>
      </div>
      
      <div class="search-loading" v-if="loading">
        <i class="el-icon-loading"></i>
        <span>正在搜索中...</span>
      </div>
      
      <div class="search-no-result" v-if="!loading && searchResults.length === 0 && hasSearched">
        <div class="no-result-icon">
          <i class="el-icon-search"></i>
        </div>
        <p class="no-result-text">没有找到与 "{{ searchKeyword }}" 相关的内容</p>
        <p class="no-result-hint">换个关键词试试吧</p>
      </div>
      
      <div class="search-results" v-if="!loading && searchResults.length > 0">
        <ul class="note-list">
          <li class="have-img" v-for="item in searchResults" :key="item.id">
            <a @click.prevent class="wrap-img" v-if="item.images && item.images.length > 0">
              <img :src="item.images[0]" alt="" class="img-blur-done">
            </a>
            <div class="content">
              <router-link :to="{path:'/articleDetail',query:{id:item.id}}" class="title" v-html="highlightText(item.title, searchKeyword)">
              </router-link>
              <p class="abstract" v-html="highlightText(item.text, searchKeyword)"></p>
              <div class="meta">
                <span class="nickname">{{ item.t_user ? item.t_user.username : '匿名用户' }}</span>
                <span class="comment-num">
                  <i class="iconfont ic-list-comments"></i>
                  {{ item.comment_num || 0 }}
                </span>
                <span class="like-num">
                  <i class="iconfont ic-list-like"></i>
                  {{ item.like_num || 0 }}
                </span>
              </div>
            </div>
          </li>
        </ul>
        
        <div class="load-more" v-if="hasMore">
          <el-button type="text" @click="loadMore" :loading="loadingMore">
            <span v-if="!loadingMore">加载更多</span>
            <span v-else>加载中...</span>
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SearchPage',
  data() {
    return {
      searchKeyword: '',
      searchResults: [],
      loading: false,
      loadingMore: false,
      hasSearched: false,
      total: 0,
      page: 1,
      limit: 10,
      hasMore: false
    }
  },
  created() {
    if (this.$route.query.keyword) {
      this.searchKeyword = this.$route.query.keyword
      this.doSearch()
    }
  },
  watch: {
    '$route'(to, from) {
      if (to.query.keyword) {
        this.searchKeyword = to.query.keyword
        this.page = 1
        this.searchResults = []
        this.doSearch()
      }
    }
  },
  methods: {
    doSearch() {
      if (!this.searchKeyword.trim()) {
        return
      }
      
      this.loading = true
      this.hasSearched = true
      
      this.$axios.get('/search', {
        params: {
          keyword: this.searchKeyword,
          page: this.page,
          limit: this.limit
        }
      }).then(res => {
        this.loading = false
        if (res && res.success && res.data) {
          if (this.page === 1) {
            this.searchResults = res.data.rows || []
          } else {
            this.searchResults = [...this.searchResults, ...(res.data.rows || [])]
          }
          this.total = res.data.total || 0
          this.hasMore = res.data.hasMore || false
        }
      }).catch(err => {
        this.loading = false
        console.error('搜索失败:', err)
        this.searchResults = []
        this.total = 0
      })
    },
    loadMore() {
      this.loadingMore = true
      this.page++
      
      this.$axios.get('/search', {
        params: {
          keyword: this.searchKeyword,
          page: this.page,
          limit: this.limit
        }
      }).then(res => {
        this.loadingMore = false
        if (res && res.success && res.data) {
          this.searchResults = [...this.searchResults, ...(res.data.rows || [])]
          this.hasMore = res.data.hasMore || false
        }
      }).catch(err => {
        this.loadingMore = false
        console.error('加载更多失败:', err)
      })
    },
    highlightText(text, keyword) {
      if (!keyword || !text) return text
      const regex = new RegExp(`(${keyword})`, 'gi')
      return text.toString().replace(regex, '<span class="highlight">$1</span>')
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
  --transition-fast: 0.15s ease;
  --transition-normal: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
}

.search-page {
  width: 1100px;
  margin: 0 auto;
  padding: 32px 0 120px 0;
  box-sizing: border-box;
  min-height: calc(100vh - 64px);
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
}

.search-result-container {
  width: 680px;
  margin: 0 auto;
  padding: 0 20px;
}

.search-header {
  margin-bottom: 24px;
  padding: 20px 24px;
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.search-title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.search-keyword {
  color: var(--primary-color);
  font-weight: 600;
  font-size: 18px;
}

.search-result-count {
  color: var(--text-muted);
  font-weight: 400;
}

.search-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.search-loading i {
  font-size: 32px;
  color: var(--primary-color);
  margin-bottom: 16px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.search-loading span {
  color: var(--text-secondary);
  font-size: 14px;
}

.search-no-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.no-result-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--bg-light);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.no-result-icon i {
  font-size: 36px;
  color: var(--text-muted);
}

.no-result-text {
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 8px;
  font-weight: 500;
}

.no-result-hint {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0;
}

.search-results {
  background: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  padding: 24px;
}

.note-list {
  margin: 0;
  padding: 0;
}

.note-list li {
  position: relative;
  width: 100%;
  margin: 0 0 17px;
  padding: 0 2px 17px 0;
  border-bottom: 1px solid var(--border-color);
  word-wrap: break-word;
  box-sizing: border-box;
}

.note-list li:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.note-list .have-img .wrap-img {
  position: absolute;
  top: 50%;
  margin-top: -60px;
  right: 0;
  width: 150px;
  height: 120px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  cursor: pointer;
}

.note-list .have-img .wrap-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--radius-sm);
  transition: transform var(--transition-normal);
}

.note-list .have-img .wrap-img:hover img {
  transform: scale(1.05);
}

.note-list .have-img>div {
  padding-right: 165px;
}

.note-list .title {
  margin: -7px 0 4px;
  display: inherit;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.5;
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.note-list .title:hover {
  color: var(--primary-color);
  text-decoration: underline;
}

.note-list .abstract {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 24px;
  color: var(--text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.note-list .meta {
  padding-right: 0 !important;
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.note-list .meta .nickname {
  color: var(--text-muted);
  transition: color var(--transition-fast);
  cursor: pointer;
}

.note-list .meta .nickname:hover {
  color: var(--text-secondary);
}

.note-list .meta .comment-num,
.note-list .meta .like-num {
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
}

.note-list .meta .comment-num:hover,
.note-list .meta .like-num:hover {
  color: var(--text-secondary);
}

.note-list .meta i {
  font-size: 12px;
}

.highlight {
  color: var(--primary-color);
  font-weight: 600;
  background: var(--primary-light);
  padding: 0 2px;
  border-radius: 2px;
}

.load-more {
  text-align: center;
  padding-top: 24px;
  margin-top: 24px;
  border-top: 1px solid var(--border-color);
}

.load-more button {
  font-size: 14px;
  color: var(--text-secondary);
  padding: 10px 24px;
  border-radius: 20px;
  transition: all var(--transition-fast);
}

.load-more button:hover {
  color: var(--primary-color);
  background: var(--primary-light);
}
</style>
