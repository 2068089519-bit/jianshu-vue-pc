<template>
  <div class="sign">
    <div class="logo"><a href="/"><img src="../../assets/img/logo.png" alt="LOGO"></a></div>
    <div class="main">
      <h4 class="title">
        <div class="normal-title">
          <router-link :to="{path:'/signIn'}"><span class="active">登陆</span></router-link>
          <b>·</b>
          <router-link :to="{path:'/signUp'}"><span>注册</span></router-link>
        </div>
      </h4>
      <div class="signIn-container">
        <form action="#" id="new_session">
          <div class="input-prepend restyle js-normal">
            <input placeholder="手机号或邮箱" type="text"  id="email_or_mobile_number" v-model="username">
            <i class="iconfont ic-user"></i>
          </div>
          <div class="input-prepend">
            <input placeholder="密码" type="password" id="password" v-model="password">
            <i class="iconfont ic-password"></i>
          </div>
          <div class="remember-btn">
            <input type="checkbox" v-model="isChecked" checked="checked" id="remember_me" @click="changeCheckStatus()">
            <span>记住我</span>
          </div>
          <div class="forget-btn">
            <a class="" data-toggle="dropdown" href="">登录遇到问题?</a>
            <ul class="dropdown-menu">
              <li><a href="">用手机号重置密码</a></li>
              <li><a href="">用邮箱重置密码</a></li>
              <li><a href="">无法用海外手机号登录</a></li>
              <li><a href="">无法用 Google 帐号登录</a></li>
            </ul>
          </div>
          <button class="sign-in-button" id="sign-in-form-submit-btn" type="button" @click="submit">
            <span id="sign-in-loading"></span>登录
          </button>
        </form>
        <div class="more-sign">
          <h6>社交帐号登录</h6>
          <ul>
            <li id="weibo-link-wrap" class="">
              <a class="weibo" id="weibo-link">
                <i class="iconfont ic-weibo"></i>
              </a>
            </li>
            <li><a class="weixin" href=""><i class="iconfont ic-wechat"></i></a></li>
            <li><a class="qq" href=""><i class="iconfont ic-qq_connect"></i></a></li>
            <li class="js-more-method"><a href="javascript:void(0);"><i class="iconfont ic-more"></i></a></li>
            <li class="js-hide-method hide"><a class="douban" href=""><i class="iconfont ic-douban"></i></a></li>
          </ul>

          <div class="weibo-geetest-captcha"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapGetters} from 'vuex'
import { Message,Loading } from 'element-ui'
import Cookies from 'js-cookie'
export default {
  data(){
    return {
      isChecked:true,
      username:'jyf',
      password:'123'
    }
  },
  computed:{
    ...mapGetters({
      user:'userInfo'
    })
  },
  methods:{
    // 提交登陆信息
    submit () {
      let username = this.username.trim();
      let password = this.password.trim();
      if(username === '' || password === ''){
        Message.error("账号密码不能为空")
      }else {
        this.$axios({
          method: 'post',
          url: '/login',
          data: {
            username: this.username,
            password: this.password
          }
        })
          .then(res => {
            localStorage['token'] = res.token
            this.$axios.defaults.headers.Authorization = localStorage['token']
            // 设置 cookie 一定要存 uuid整个系统依赖这个数据进行校验和存储
            // 且必须先设置uuid的cookie再进行vuex的存储，因为vuex存储依赖cookie的uuid
            Cookies.set('uuid', res.uid, {
              expires: 1
            })
            Message.success('登录成功')
            this.$store.dispatch('changeUserInfo',res)

            // 给提示留出时间，延迟跳转
            setTimeout(() => {
              let path = this.$route.query.redirect || '/';
              this.$router.push({path:path})
            }, 500)
          })
          .catch(err => {
            console.log('err', err)
            Message.error(err.msg || err.message || '登录失败，请检查账号密码是否正确')
          })
      }
    },
    changeCheckStatus(){
      this.isChecked = !this.isChecked;
    }
  }
}
</script>

<style>
  :root {
    --primary-color: #ec6149;
    --primary-light: #fef7f5;
    --primary-gradient: linear-gradient(135deg, #ec6149 0%, #f5937f 100%);
    --text-primary: #333333;
    --text-secondary: #71777c;
    --text-muted: #969696;
    --border-color: #e8e8e8;
    --bg-light: #f7f7f7;
    --bg-gradient: linear-gradient(135deg, #fafafa 0%, #f5f5f5 50%, #faf0ee 100%);
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06);
    --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.08);
    --shadow-lg: 0 10px 40px rgba(0, 0, 0, 0.15), 0 4px 16px rgba(0, 0, 0, 0.1);
    --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
    --transition-fast: 0.15s ease;
    --transition-normal: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    --radius-sm: 8px;
    --radius-md: 16px;
    --radius-lg: 24px;
    --radius-xl: 32px;
  }

  .sign {
    height: 100%;
    min-height: 100vh;
    text-align: center;
    font-size: 14px;
    background: var(--bg-gradient);
    margin-top: -30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .sign::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 20%, rgba(236, 97, 73, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(236, 97, 73, 0.03) 0%, transparent 50%);
    pointer-events: none;
  }

  .sign .logo {
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
  }

  .sign .logo a {
    display: block;
    transition: transform var(--transition-fast);
  }

  .sign .logo a:hover {
    transform: scale(1.02);
  }

  .sign .logo img {
    width: 150px;
    height: auto;
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.08));
  }

  .sign .main {
    width: 440px;
    margin: 60px auto 0;
    padding: 48px 40px 40px;
    background-color: #fff;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    vertical-align: middle;
    display: inline-block;
    position: relative;
    z-index: 5;
    border: 1px solid rgba(232, 232, 232, 0.8);
  }

  .sign .main::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--primary-gradient);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }

  .sign .main .title {
    margin: 0 auto 40px;
    padding: 0;
    font-weight: 400;
    color: var(--text-muted);
  }

  .sign .main .title .normal-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }

  .sign .main .title .active {
    font-weight: 600;
    color: var(--primary-color);
    border-bottom: 2px solid var(--primary-color);
    padding-bottom: 8px;
  }

  .sign .main .title b {
    padding: 0;
    color: var(--border-color);
    font-weight: 400;
    font-size: 16px;
  }

  .sign .main .title a {
    padding: 0 0 8px 0;
    color: var(--text-muted);
    font-size: 18px;
    transition: color var(--transition-fast);
    border-bottom: 2px solid transparent;
  }

  .sign .main .title a:hover:not(.active) {
    color: var(--text-secondary);
  }

  .sign form {
    margin-bottom: 24px;
  }

  .sign form .restyle {
    margin-bottom: 0;
  }

  .sign form .input-prepend {
    position: relative;
    width: 100%;
    margin-bottom: 20px;
  }

  .sign form .input-prepend input {
    width: 100%;
    height: 52px;
    margin-bottom: 0;
    padding: 12px 16px 12px 48px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background-color: #ffffff;
    vertical-align: middle;
    font-size: 15px;
    color: var(--text-primary);
    transition: all var(--transition-normal);
  }

  .sign form .input-prepend input::placeholder {
    color: var(--text-muted);
  }

  .sign form .input-prepend input:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(236, 97, 73, 0.1);
    outline: none;
    background: #fff;
  }

  .sign form .input-prepend input:hover:not(:focus) {
    border-color: #d0d0d0;
  }

  .sign form .input-prepend i {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 16px;
    font-size: 20px;
    color: var(--text-muted);
    transition: color var(--transition-fast);
  }

  .sign form .input-prepend input:focus + i {
    color: var(--primary-color);
  }

  .sign form .restyle input {
    border-bottom: 1px solid var(--border-color);
    border-radius: var(--radius-md);
  }

  .sign form .js-normal + .input-prepend input {
    border-radius: var(--radius-md);
  }

  .sign .remember-btn {
    float: left;
    margin: 20px 0;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  .sign .remember-btn input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: var(--primary-color);
    cursor: pointer;
  }

  .sign .remember-btn span {
    color: var(--text-secondary);
    font-size: 14px;
    user-select: none;
  }

  .sign .forget-btn {
    float: right;
    position: relative;
    margin: 20px 0;
    font-size: 14px;
  }

  .sign .forget-btn a {
    color: var(--text-muted);
    transition: color var(--transition-fast);
    padding: 4px 0;
  }

  .sign .forget-btn a:hover {
    color: var(--primary-color);
  }

  .sign .forget-btn .dropdown-menu {
    position: absolute;
    top: 100%;
    left: auto;
    right: 0;
    z-index: 1000;
    display: none;
    float: left;
    min-width: 180px;
    padding: 8px 0;
    margin: 4px 0 0;
    list-style: none;
    font-size: 14px;
    text-align: left;
    background-color: #fff;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    background-clip: padding-box;
  }

  .sign .forget-btn:hover .dropdown-menu {
    display: block;
  }

  .sign .forget-btn .dropdown-menu li {
    padding: 0;
  }

  .sign .forget-btn .dropdown-menu a {
    display: block;
    padding: 10px 16px;
    color: var(--text-secondary);
    transition: all var(--transition-fast);
  }

  .sign .forget-btn .dropdown-menu a:hover {
    color: var(--primary-color);
    background: var(--primary-light);
  }

  .sign .sign-in-button {
    background: var(--primary-gradient);
  }

  .sign .sign-in-button, .sign .sign-up-button {
    margin-top: 20px;
    width: 100%;
    padding: 14px 24px;
    font-size: 17px;
    font-weight: 600;
    border: none;
    border-radius: var(--radius-xl);
    color: #fff;
    background: var(--primary-gradient);
    cursor: pointer;
    outline: none;
    display: block;
    clear: both;
    transition: all var(--transition-normal);
    box-shadow: 0 4px 12px rgba(236, 97, 73, 0.35);
    letter-spacing: 0.5px;
  }

  .sign .sign-in-button:hover, .sign .sign-up-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(236, 97, 73, 0.45);
  }

  .sign .sign-in-button:active, .sign .sign-up-button:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(236, 97, 73, 0.35);
  }

  .sign .more-sign {
    margin-top: 40px;
    position: relative;
  }

  .sign .more-sign::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, var(--border-color) 20%, var(--border-color) 80%, transparent 100%);
  }

  .sign .more-sign h6 {
    position: relative;
    display: inline-block;
    margin: 0 0 20px;
    font-size: 13px;
    color: var(--text-muted);
    background: #fff;
    padding: 0 16px;
    font-weight: 400;
  }

  .sign .more-sign ul {
    margin-bottom: 10px;
    list-style: none;
    display: flex;
    justify-content: center;
    gap: 16px;
    padding: 0;
  }

  .sign .more-sign ul li {
    margin: 0;
    display: inline-block;
    font-size: 24px;
  }

  .sign .more-sign ul li a {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--bg-light);
    transition: all var(--transition-normal);
    border: 1px solid var(--border-color);
  }

  .sign .more-sign ul li a:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }

  .sign .more-sign .ic-weibo {
    color: #e05244;
  }

  .sign .more-sign .ic-wechat {
    color: #07c160;
  }

  .sign .more-sign .ic-qq_connect {
    color: #12b7f5;
  }

  .sign .more-sign .ic-more {
    color: var(--text-muted);
  }

  .sign .more-sign .js-hide-method {
    transition: all var(--transition-normal);
  }
</style>
