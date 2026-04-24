<template>
  <div class="header-component">
    <router-link to="/" class="header-logo"><img src="../assets/img/logo.png"/></router-link>
    <router-link to="/articleWrite" class="btn write-btn"><i class="iconfont ic-write"></i>写文章</router-link>
    <router-link to="/signUp" class="btn sign-up" v-if="!navShow">注册</router-link>
    <router-link to="/signIn" class="btn log-in" v-if="!navShow">登录</router-link>
    <span class="btn log-in userInfo" v-if="navShow">
       <el-dropdown placement="bottom-start" @command="setting">
        <span class="el-dropdown-link">
          <img :src="user.header_url"/><i class="el-icon-caret-bottom updown"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item><i class="icon-ali-geren orange"></i> 我的主页</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-shoucang orange"></i> 收藏的文章</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-xihuan orange"></i> 喜欢的文章</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-renminbi orange"></i> 已购内容</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-qianbao orange"></i> 我的钱包</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-shezhi orange"></i> 设置</el-dropdown-item>
          <el-dropdown-item><i class="icon-ali-bangzhu orange"></i> 帮助反馈</el-dropdown-item>
          <el-dropdown-item command="logout"><i class="icon-ali-logout orange"></i> 退出</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
     </span>
    <span class="btn log-in language">Aa</span>
    <div class="container">
      <ul class="nav navbar-nav">
        <li class="tab" v-if="!navShow" >
          <router-link to="/">
            <span class="menu-text">首页</span>
            <i class="iconfont ic-navigation-discover menu-icon"></i>
          </router-link>
        </li>
        <li class="tab" v-if="!navShow" >
          <router-link to="/download" class="app-download-btn"><span class="menu-text">下载APP</span><i
            class="iconfont menu-icon ic-navigation-download"></i></router-link>
        </li>
        <li class="tab" v-if="navShow" >
          <router-link to="/">
            <span class="menu-text">发现</span>
          </router-link>
        </li>
        <li class="tab" v-if="navShow" >
          <router-link to="/author">
            <span class="menu-text">关注</span>
          </router-link>
        </li>
        <li class="tab" v-if="navShow" style="margin-right: 20px;">
          <router-link to="/author2">
            <el-dropdown placement="bottom-start">
              <el-badge :value="1" class="item">
                <span class="menu-text">消息</span>
              </el-badge>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item><i class="icon-ali-pinglun orange"></i> 评论</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-duanxin orange"></i> 简信</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-shangchuan orange"></i> 投稿请求</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-xihuan orange"></i> 喜欢和赞</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-yiguanzhu orange"></i> 关注</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-renminbi orange"></i> 奖赏和付费</el-dropdown-item>
                <el-dropdown-item><i class="icon-ali-qita orange"></i> 更多</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </router-link>
        </li>
        <li class="search">
          <form @submit.prevent="search">
            <input type="text" placeholder="搜索" class="search-input" @focus="changeWidth('longer')"
                   @blur="changeWidth('shorter')" v-model="searchText" @keyup.enter="search"/>
            <a class="search-btn" href="javascript:;" @click="search"><i class="iconfont ic-search"></i></a>
            <div :class="{'navbar-search-tips':true,show:tips}">
              <div class="search-trending">
                <div class="search-trending-header clearfix">
                  <span>热门搜索</span>
                  <a href="javascript:;" @click="changeTips"><i class="iconfont ic-search-change" style="transform:rotate(0deg)"></i>换一批</a>
                </div>
                <ul class="search-trending-tag-wrap">
                  <li v-for="info in tipsList"><a href="javascript:;" @click="selectSearchText(info.text)">{{info.text}}</a></li>
                </ul>
              </div>
              <ul class="search-trending-tag-wrap-history">
                <li v-for="(info, index) in tipsHistory" @click="selectSearchText(info.text)">
                  <i class="el-icon-time"></i>
                  <span>{{info.text}}</span>
                  <i class="el-icon-close" @click.stop="removeHistory(index)"></i>
                </li>
              </ul>
            </div>
          </form>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
  import {mapGetters,mapState} from 'vuex'
  import {Message, MessageBox} from 'element-ui'

  export default {
    data() {
      return {
        navShow: false,
        user:null,
        tab:true,
        tips: false,
        tipsList:[],
        tipsHistory:[],
        searchText:'',
      }
    },
    computed: {
      ...mapState({
        userInfo: state => state.Users.user
      })
    },
    mounted(){
      this.$store.dispatch('getUserInfo')
      this.user = this.userInfo
      if(this.user){
        this.navShow = true
      }
      // 获取tips 后台获取
      this.tipsList = [
        {text:'小程序'},
        {text:'三生三世'},
        {text:'vue'},
        {text:'react'},
        {text:'angular'},
        {text:'揭远飞'},
        {text:'帅哥'},
        {text:'故事'},
        {text:'PHP'},
        {text:'node'},
        {text:'测试'}
        ]
      this.tipsHistory = JSON.parse(localStorage.getItem('TipsHistory'))||[];
    },
    methods: {
      search() {
        if (!this.searchText || !this.searchText.trim()) {
          Message.warning('请输入搜索关键词')
          return
        }
        this.tipsHistory.unshift({text:this.searchText.trim()})
        if (this.tipsHistory.length > 10) {
          this.tipsHistory = this.tipsHistory.slice(0, 10)
        }
        localStorage.setItem('TipsHistory',JSON.stringify(this.tipsHistory))
        this.tips = false
        this.$router.push({ path: '/search', query: { keyword: this.searchText.trim() }})
      },
      changeTips() {
        this.tips = true;
      },
      setting(command) {
        if(command === 'logout'){
          this.logout()
        }
      },
      logout(){
        this.$store.dispatch('logout',null)
        this.$router.push({path:'signIn'})
      },
      changeWidth(str) {
        let el = event.target;
        if (str === 'shorter') {
          el.style.width = '140px';
          this.tips = false
        } else if (str === 'longer') {
          this.tips = true
          el.style.width = '200px';
        }
      },
      selectSearchText(text) {
        this.searchText = text;
        this.search();
      },
      removeHistory(index) {
        this.tipsHistory.splice(index, 1);
        localStorage.setItem('TipsHistory', JSON.stringify(this.tipsHistory));
      }
    },
    watch: {
      userInfo: function (cur,old) {
        this.user = cur
        if(this.user){
          this.navShow = true
        }else{
          this.navShow = false
        }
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
  }

  .header-component {
    height: 64px;
    border-bottom: 1px solid var(--border-color);
    background: #ffffff;
    box-shadow: var(--shadow-sm);
    width: 100%;
    position: relative;
    z-index: 100;
    transition: box-shadow var(--transition-normal);
  }

  .header-component:hover {
    box-shadow: var(--shadow-md);
  }

  .header-logo {
    width: 120px;
    display: inline-block;
    margin-top: 12px;
    transition: transform var(--transition-fast);
  }

  .header-logo:hover {
    transform: scale(1.02);
  }

  .header-logo img {
    height: 100%;
    width: 100%;
    object-fit: contain;
  }

  .write-btn {
    float: right;
    width: 110px;
    height: 42px;
    line-height: 42px;
    margin: 11px 20px 0;
    border-radius: 24px;
    font-size: 15px;
    color: #fff;
    background: linear-gradient(135deg, var(--primary-color) 0%, #f5937f 100%);
    box-shadow: 0 2px 8px rgba(236, 97, 73, 0.35);
    transition: all var(--transition-normal);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .write-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    transition: left 0.5s ease;
  }

  .write-btn:hover::before {
    left: 100%;
  }

  .write-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(236, 97, 73, 0.5);
    background: linear-gradient(135deg, #d94e36 0%, var(--primary-color) 100%);
  }

  .write-btn:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(236, 97, 73, 0.35);
  }

  .write-btn i {
    margin-right: 6px;
    font-size: 16px;
  }

  .sign-up {
    float: right;
    width: 88px;
    height: 40px;
    line-height: 38px;
    margin: 12px 8px 0 20px;
    border: 1px solid rgba(236, 97, 73, 0.6);
    color: var(--primary-color);
    border-radius: 24px;
    font-size: 15px;
    background: var(--primary-light);
    transition: all var(--transition-normal);
    text-align: center;
  }

  .sign-up:hover {
    color: #ffffff;
    border-color: var(--primary-color);
    background: var(--primary-color);
    box-shadow: 0 2px 8px rgba(236, 97, 73, 0.35);
    transform: translateY(-1px);
  }

  .log-in {
    float: right;
    margin: 18px 12px 0 12px;
    font-size: 15px;
    color: var(--text-secondary);
    padding: 4px 12px;
    border-radius: 16px;
    transition: all var(--transition-fast);
  }

  .log-in:hover {
    color: var(--primary-color);
    background: var(--primary-light);
  }

  .container {
    margin-right: auto;
    margin-left: auto;
    margin-top: -64px;
    padding-left: 40px;
    padding-right: 40px;
  }

  .navbar-nav {
    float: left;
    margin: 0;
    display: flex;
    align-items: center;
  }

  .navbar-nav li {
    margin-right: 8px;
  }

  .navbar-nav>.active>a {
    color: var(--primary-color);
    background: none;
  }

  .navbar-nav li>a {
    padding-top: 18px;
  }

  .tab a {
    height: 64px;
    line-height: 30px;
    padding: 17px 20px;
    color: var(--text-secondary);
    font-weight: 500;
    transition: all var(--transition-fast);
    position: relative;
  }

  .tab a::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: var(--primary-color);
    transition: all var(--transition-normal);
    transform: translateX(-50%);
  }

  .tab a:hover {
    color: var(--primary-color);
    background: transparent !important;
  }

  .tab a:hover::after {
    width: 40%;
  }

  .nav form {
    position: relative;
    top: 12px;
    margin: 0 0 20px;
  }

  .nav form .ic-search {
    margin: 7px -1px 0 0;
    display: block;
    transition: color var(--transition-fast);
  }

  .nav form .search-input {
    padding: 0 44px 0 20px;
    width: 180px;
    height: 40px;
    font-size: 14px;
    border: 1px solid var(--border-color);
    border-radius: 24px;
    background: var(--bg-light);
    transition: all var(--transition-normal);
  }

  .nav form .search-input:focus {
    border-color: var(--primary-color);
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(236, 97, 73, 0.1);
    outline: none;
  }

  .nav form .search-btn {
    position: absolute;
    top: 5px;
    right: 6px;
    width: 30px;
    height: 30px !important;
    line-height: 30px !important;
    padding: 0 !important;
    color: var(--text-muted) !important;
    text-align: center;
    border-radius: 50%;
    transition: all var(--transition-fast);
  }

  .nav form .search-btn:hover {
    background: var(--primary-light);
    color: var(--primary-color) !important;
  }

  .navbar-search-tips {
    position: absolute;
    background-color: #fff;
    box-shadow: var(--shadow-lg);
    margin-top: 12px;
    width: 280px;
    left: 0;
    top: 100%;
    visibility: hidden;
    opacity: 0;
    border-radius: 12px;
    z-index: 999999;
    transition: all var(--transition-normal);
    border: 1px solid var(--border-color);
    overflow: hidden;
  }

  .navbar-search-tips.show {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }

  .search input {
    transition: all var(--transition-normal);
  }

  .search-trending {
    padding: 20px 20px 10px;
  }

  .search-trending-header {
    height: 24px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .search-trending-header span {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .search-trending-header a {
    font-size: 13px;
    color: var(--text-muted);
    background-color: transparent;
    border-width: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 4px;
    transition: color var(--transition-fast);
  }

  .search-trending-header a:hover {
    color: var(--primary-color);
  }

  .search-trending-header i {
    display: inline-block;
    line-height: 1;
    transition: all var(--transition-slow);
  }

  .search-trending-tag-wrap {
    font-size: 0;
  }

  .search-trending-tag-wrap li {
    margin-right: 10px;
    margin-bottom: 10px;
    display: inline-block;
    line-height: 1;
  }

  .search-trending-tag-wrap li a {
    padding: 6px 14px;
    font-size: 13px;
    color: var(--text-secondary);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    background: var(--bg-light);
    transition: all var(--transition-fast);
    display: inline-block;
  }

  .search-trending-tag-wrap li a:hover {
    color: var(--primary-color);
    border-color: var(--primary-color);
    background: var(--primary-light);
    transform: translateY(-1px);
  }

  .search-trending-tag-wrap-history {
    border-top: 1px solid var(--border-color);
    padding: 10px;
    background: #fafafa;
  }

  .search-trending-tag-wrap-history li {
    width: 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    border-radius: 8px;
    padding: 10px 14px;
    transition: all var(--transition-fast);
    margin-bottom: 4px;
  }

  .search-trending-tag-wrap-history li:hover {
    background: #ffffff;
    box-shadow: var(--shadow-sm);
  }

  .search-trending-tag-wrap-history li span {
    flex: 1;
    margin-left: 12px;
    font-size: 14px;
    color: var(--text-secondary);
  }

  .search-trending-tag-wrap-history li .el-icon-time {
    color: var(--text-muted);
  }

  .search-trending-tag-wrap-history li .el-icon-close {
    color: var(--text-muted);
    transition: color var(--transition-fast);
  }

  .search-trending-tag-wrap-history li .el-icon-close:hover {
    color: var(--primary-color);
  }

  .userInfo {
    margin: 0;
    height: 100%;
    border-radius: 0;
    display: flex;
    align-items: center;
    padding: 0 8px;
  }

  .userInfo:hover {
    background: var(--bg-light);
  }

  .userInfo .el-dropdown-link {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 20px;
    transition: all var(--transition-fast);
  }

  .userInfo .el-dropdown-link:hover {
    background: var(--primary-light);
  }

  .nav>li>a:hover {
    background: transparent !important;
  }

  .router-link-exact-active .menu-text {
    color: var(--primary-color) !important;
    font-weight: 600;
  }

  .router-link-exact-active i {
    color: var(--primary-color) !important;
  }

  .userInfo img {
    border: 2px solid var(--border-color);
    height: 36px;
    width: 36px;
    border-radius: 50%;
    transition: all var(--transition-normal);
    position: relative;
    z-index: 1;
  }

  .userInfo:hover img {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px var(--primary-light);
    transform: scale(1.05);
  }

  .userInfo .el-dropdown-link {
    position: relative;
  }

  .userInfo .el-dropdown-link::after {
    content: '';
    position: absolute;
    bottom: 6px;
    right: 8px;
    width: 10px;
    height: 10px;
    background: #52c41a;
    border: 2px solid #ffffff;
    border-radius: 50%;
    z-index: 2;
    box-shadow: 0 0 0 1px rgba(0,0,0,0.1);
  }

  .orange {
    margin-right: 10px;
    font-size: 20px;
    color: var(--primary-color);
  }

  .updown {
    font-size: 16px;
    color: var(--text-muted);
    transition: color var(--transition-fast);
  }

  .el-dropdown-link:hover .updown {
    color: var(--primary-color);
  }

  .tab .menu-text {
    font-size: 15px;
    font-weight: 500;
  }

  .language {
    font-weight: 600;
    font-size: 18px;
    margin: 18px 12px 0 8px;
    color: var(--text-muted);
    padding: 4px 10px;
    border-radius: 12px;
    transition: all var(--transition-fast);
  }

  .language:hover {
    color: var(--text-secondary);
    background: var(--bg-light);
  }
</style>
<style>
  .nav li.tab .el-badge__content.is-fixed {
    right: 1px;
  }
</style>


