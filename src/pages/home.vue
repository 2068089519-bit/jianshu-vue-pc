<template>
  <div class="homepage">
    <div class="home-main-left">
      <div class="homepageCarousel" @mouseover="clearTimer()" @mouseout="selfAdd()">
        <div class="carouselshow">
          <transition-group tag="ul" name="carousel">
            <li v-for="(img,index) in carouselImg" :key="index" v-show="mark === index">
              <a href="#"><img :src="img"/></a>
            </li>
          </transition-group>
        </div>
        <div class="carousel-bar">
          <span v-for="(item,index) in carouselImg" :key="index" :class="{active: mark === index}"
                @click="changeMark(index)"></span>
        </div>
      </div>
      <div class="hots">
        <a class="hot" @click="viewMore(hot.name)" v-for="hot in hots">
          <img :src="hot.src" alt=""><span class="name" v-text="hot.name"></span>
        </a>
        <a class="more-hot" @click="goToHotTopics">更多热门主题<i class="iconfont ic-link"></i></a>
      </div>
      <div class="book-section">
        <div class="book-section-header">
          <span class="book-section-title">精选书籍</span>
          <span class="book-section-more" @click="toggleBooks" :class="{ expanded: showAllBooks }">
            <span v-if="!showAllBooks">查看更多 ></span>
            <span v-else>收起 <i class="el-icon-arrow-up"></i></span>
          </span>
        </div>
        <div class="book-list" :class="{ 'book-list-expanded': showAllBooks }">
          <div class="book-card" v-for="book in displayedBooks" :key="book.id">
            <img :src="book.cover" :alt="book.title" class="book-card-image">
            <div class="book-card-content">
              <div class="book-card-title">{{book.title}}</div>
              <div class="book-card-author">{{book.author}}</div>
              <div class="book-card-meta">
                <span class="book-card-rating">★ {{book.rating}}</span>
                <span>{{book.views}} 阅读</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="split-line"></div>
      <!--按需加载文章-->
      <article-list :articleList="articles.rows"></article-list>
      <div class="more" v-show="articles.rows.length > 0 && moreButton">
        <el-button type="info" round @click="articleMore"><i class="el-icon-loading" v-show="moreButtonLoading"></i>阅读更多</el-button>
      </div>

    </div>
    <div class="home-main-right">
      <div class="board">
        <a href="#"><img src="../assets/img/banner.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner2.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner3.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner4.png" alt=""></a>
        <a href="#"><img src="../assets/img/banner5.png" alt=""></a>
      </div>
      <a href="javascript:;" id="download-qrcode">
        <img src="../assets/img/qrcode.png" alt="" class="qrcode">
        <div class="info">
          <div class="title" @click="getArticleList">下载简书手机App<i class="iconfont ic-link"></i></div>
          <div class="description">随时随地发现和创作内容</div>
        </div>
      </a>
      <recommended-author></recommended-author>
    </div>
  </div>
</template>

<script>
  import {mapState} from 'vuex'
  import recommendedAuthor from '../components/recommendedAuthor'
  import ArticleList from './../pages/article/articleList'
  import {Message, MessageBox} from 'element-ui'

  export default {
    components: {
      recommendedAuthor,
      ArticleList
    },
    computed: {
      ...mapState({
        // articles: state => state.Author.authorInformation[0].articleLists.hots
      })
    },
    data() {
      return {
        timer: null,
        mark: 0,  //比对图片索引的变量
        carouselImg: [
          require('../assets/img/carousel1.jpg'),
          require('../assets/img/carousel2.jpg'),
          require('../assets/img/carousel3.jpg')
        ],
        hots: [
          {src: require('../assets/img/hot1.jpg'), name: '人文社科'},
          {src: require('../assets/img/hot2.jpg'), name: '@IT·互联网'},
          {src: require('../assets/img/hot3.jpg'), name: '读书'},
          {src: require('../assets/img/hot4.jpg'), name: '手绘'},
          {src: require('../assets/img/hot5.png'), name: '旅行·在路上'},
          {src: require('../assets/img/hot6.jpg'), name: '故事'},
          {src: require('../assets/img/hot7.jpg'), name: '历史'},
        ],
        articles:{
          rows:[],
          offset:0,
          limit:20,
        },
        moreButton: true,
        moreButtonLoading: false,
        showAllBooks: false,
        bookList: [
          {
            id: 1,
            title: '活着',
            author: '余华',
            rating: '9.4',
            views: '12.8万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20literary%20novel%20book%20cover%20design%2C%20minimalist%20style%2C%20warm%20colors%2C%20Huozhe%20To%20Live%20by%20Yu%20Hua&image_size=portrait_4_3'
          },
          {
            id: 2,
            title: '百年孤独',
            author: '加西亚·马尔克斯',
            rating: '9.3',
            views: '10.5万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=magic%20realism%20literature%20book%20cover%2C%20One%20Hundred%20Years%20of%20Solitude%20style%2C%20butterflies%20and%20flowers%2C%20romantic%20aesthetic&image_size=portrait_4_3'
          },
          {
            id: 3,
            title: '三体',
            author: '刘慈欣',
            rating: '9.3',
            views: '18.2万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20science%20fiction%20book%20cover%2C%20The%20Three%20Body%20Problem%20style%2C%20deep%20space%20universe%2C%20stars%20and%20planets%2C%20dark%20mysterious%20atmosphere&image_size=portrait_4_3'
          },
          {
            id: 4,
            title: '平凡的世界',
            author: '路遥',
            rating: '9.0',
            views: '8.7万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20rural%20literature%20book%20cover%2C%20Ordinary%20World%20by%20Lu%20Yao%2C%20Loess%20Plateau%20scenery%2C%20warm%20earth%20tones%2C%20nostalgic%20style&image_size=portrait_4_3'
          },
          {
            id: 5,
            title: '围城',
            author: '钱钟书',
            rating: '9.1',
            views: '9.3万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20modern%20literature%20book%20cover%2C%20Fortress%20Besieged%20by%20Qian%20Zhongshu%2C%20intellectual%20satire%20theme%2C%20elegant%20minimalist%20design%2C%20vintage%20style&image_size=portrait_4_3'
          },
          {
            id: 6,
            title: '解忧杂货店',
            author: '东野圭吾',
            rating: '8.6',
            views: '15.1万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20novel%20book%20cover%2C%20Miracles%20of%20the%20Namiya%20General%20Store%20style%2C%20cozy%20grocery%20store%20at%20night%2C%20warm%20lighting%2C%20heartwarming%20vibe&image_size=portrait_4_3'
          },
          {
            id: 7,
            title: '红楼梦',
            author: '曹雪芹',
            rating: '9.6',
            views: '25.3万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20classic%20novel%20Dream%20of%20the%20Red%20Chamber%20book%20cover%2C%20traditional%20Chinese%20art%20style%2C%20elegant%20peach%20blossom%20design&image_size=portrait_4_3'
          },
          {
            id: 8,
            title: '白夜行',
            author: '东野圭吾',
            rating: '9.2',
            views: '20.8万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20mystery%20novel%20Journey%20Under%20the%20Midnight%20Sun%20book%20cover%2C%20dark%20mysterious%20atmosphere%2C%20moonlight%20shadow%20design&image_size=portrait_4_3'
          },
          {
            id: 9,
            title: '嫌疑人X的献身',
            author: '东野圭吾',
            rating: '9.0',
            views: '18.5万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20mystery%20novel%20The%20Devotion%20of%20Suspect%20X%20book%20cover%2C%20mathematical%20equation%20theme%2C%20dramatic%20mystery%20aesthetic&image_size=portrait_4_3'
          },
          {
            id: 10,
            title: '挪威的森林',
            author: '村上春树',
            rating: '8.8',
            views: '16.2万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20literary%20novel%20Norwegian%20Wood%20book%20cover%2C%20romantic%20melancholic%20style%2C%20forest%20green%20tones%2C%20nostalgic%20aesthetic&image_size=portrait_4_3'
          },
          {
            id: 11,
            title: '追风筝的人',
            author: '卡勒德·胡赛尼',
            rating: '8.9',
            views: '14.7万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Kite%20Runner%20book%20cover%2C%20Afghanistan%20sky%20with%20flying%20kites%2C%20warm%20sunset%20colors%2C%20emotional%20dramatic%20style&image_size=portrait_4_3'
          },
          {
            id: 12,
            title: '小王子',
            author: '圣埃克苏佩里',
            rating: '9.0',
            views: '22.1万',
            cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Little%20Prince%20book%20cover%2C%20whimsical%20children%27s%20literature%20style%2C%20stars%20and%20planets%2C%20rose%20flower%2C%20soft%20pastel%20colors&image_size=portrait_4_3'
          }
        ]
      }
    },
    computed: {
      displayedBooks() {
        if (this.showAllBooks) {
          return this.bookList;
        }
        return this.bookList.slice(0, 6);
      }
    },
    mounted() {
      this.getArticleList();
    },
    methods: {
      getArticleList() {
        this.$axios.get('/getArticleList',{params:{offset:this.articles.offset,limit:this.articles.limit}}).then(res => {
          this.moreButtonLoading = false;
          if(res.rows.length < this.articles.limit){
            this.moreButton = false
          }
          if(res.rows.length > 0){
            this.articles.offset = this.articles.offset + res.count;
          }else{
            this.moreButton = false
            Message.success('已经没有更多新的信息了')
            return false;
          }
          this.articles.rows.push(...res.rows);
        }).catch(err => {
        })
      },
      articleMore() {
        this.moreButtonLoading = true;
        setTimeout(()=>{
          this.getArticleList();
        },1000)

      },
      //自加1
      selfAdd() {
        var self = this;
        self.timer = setInterval(function () {
          self.mark++;
          if (self.mark === 3) {
            self.mark = 0;
          }
        }, 3500);
      },
      changeMark(index) {
        this.mark = index;
      },
      clearTimer() {
        clearInterval(this.timer);
      },
      viewMore(theme) {
        this.$store.dispatch('confirmAuthor', theme);
        this.$router.push('/author');
      },
      goToHotTopics() {
        this.$router.push('/hotTopics');
      },
      toggleBooks() {
        this.showAllBooks = !this.showAllBooks;
      }
    },
    created() {
      this.selfAdd();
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
    --bg-gradient: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06);
    --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.08);
    --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.12), 0 4px 10px rgba(0, 0, 0, 0.08);
    --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
    --transition-fast: 0.15s ease;
    --transition-normal: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 24px;
  }

  .homepage {
    width: 1100px;
    margin: 0 auto;
    padding: 32px 0 120px 0;
    box-sizing: border-box;
    min-height: calc(100vh - 64px);
    background: var(--bg-gradient);
  }

  .home-main-left {
    width: 680px;
    float: left;
    padding: 0 20px;
  }

  .home-main-right {
    width: 340px;
    margin: 0 0 0 30px;
    display: inline-block;
    padding: 0 20px;
  }

  .homepage .homepageCarousel {
    border-radius: var(--radius-lg);
    overflow: hidden;
    z-index: 10;
    width: 100%;
    height: 300px;
    position: relative;
    box-shadow: var(--shadow-card);
    transition: all var(--transition-normal);
  }

  .homepage .homepageCarousel:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  .homepage .homepageCarousel ul {
    overflow: hidden;
  }

  .homepage .homepageCarousel .carouselshow {
    width: 100%;
    height: 300px;
  }

  .homepage .homepageCarousel li {
    position: absolute;
  }

  .homepage .homepageCarousel img {
    width: 100%;
    height: 300px;
    object-fit: cover;
  }

  .homepage .homepageCarousel .carousel-bar {
    position: absolute;
    width: 100%;
    bottom: 16px;
    margin: 0 auto;
    z-index: 10;
    text-align: center;
  }

  .homepage .homepageCarousel .carousel-bar span {
    width: 8px;
    height: 8px;
    border: none;
    background-color: rgba(255, 255, 255, 0.5);
    display: inline-block;
    margin-right: 8px;
    border-radius: 50%;
    cursor: pointer;
    transition: all var(--transition-fast);
  }

  .homepage .homepageCarousel .carousel-bar span:hover {
    background-color: rgba(255, 255, 255, 0.8);
    transform: scale(1.2);
  }

  .homepage .homepageCarousel .active {
    background: var(--primary-color) !important;
    width: 24px !important;
    border-radius: 4px !important;
  }

  .homepage .hots {
    margin: 32px 0 24px 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .homepage .hots .hot {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    background: #ffffff;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: pointer;
    transition: all var(--transition-normal);
    box-shadow: var(--shadow-sm);
  }

  .homepage .hots .hot:hover {
    border-color: var(--primary-color);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  .homepage .hots .hot img {
    width: 40px;
    height: 40px;
    object-fit: cover;
  }

  .homepage .hots .hot .name {
    display: inline-block;
    padding: 0 16px 0 10px;
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
    transition: color var(--transition-fast);
  }

  .homepage .hots .hot:hover .name {
    color: var(--primary-color);
  }

  .homepage .more-hot {
    display: inline-flex;
    align-items: center;
    margin-top: 8px;
    font-size: 14px;
    color: var(--text-muted);
    padding: 8px 16px;
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
  }

  .homepage .more-hot:hover {
    color: var(--primary-color);
    background: var(--primary-light);
  }

  .homepage .more-hot i {
    margin-left: 4px;
    transition: transform var(--transition-fast);
  }

  .homepage .more-hot:hover i {
    transform: translateX(4px);
  }

  .split-line {
    margin: 0 0 24px;
    border-top: 1px solid var(--border-color);
    height: 1px;
    background: transparent;
  }

  .homepage .board {
    margin-top: 0;
    padding-bottom: 16px;
    min-height: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .homepage .board a {
    display: block;
    overflow: hidden;
    border-radius: var(--radius-md);
    transition: all var(--transition-normal);
    box-shadow: var(--shadow-sm);
  }

  .homepage .board a:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }

  .homepage .board img {
    width: 100%;
    min-height: 50px;
    margin-bottom: 0;
    border-radius: 0;
    transition: transform var(--transition-slow);
  }

  .homepage .board a:hover img {
    transform: scale(1.02);
  }

  .homepage #download-qrcode {
    margin-bottom: 24px;
    padding: 20px;
    width: 100%;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    background-color: #ffffff;
    display: flex;
    align-items: center;
    transition: all var(--transition-normal);
    box-shadow: var(--shadow-sm);
    cursor: pointer;
  }

  .homepage #download-qrcode:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
    border-color: var(--primary-color);
  }

  .homepage #download-qrcode .qrcode {
    width: 56px;
    height: 56px;
    opacity: 1;
    border-radius: var(--radius-sm);
  }

  .homepage #download-qrcode .info {
    display: inline-block;
    vertical-align: middle;
    margin-left: 16px;
  }

  .homepage #download-qrcode .info .title {
    font-size: 16px;
    color: var(--text-primary);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .homepage #download-qrcode .info .description {
    margin-top: 6px;
    font-size: 13px;
    color: var(--text-muted);
  }

  .more {
    width: 100%;
    padding: 24px 15px;
  }

  .more button {
    width: 100%;
    border-radius: var(--radius-xl) !important;
    padding: 14px 24px !important;
    font-size: 15px !important;
    font-weight: 500 !important;
    transition: all var(--transition-normal) !important;
    box-shadow: var(--shadow-sm) !important;
    border: none !important;
  }

  .more button:hover {
    box-shadow: var(--shadow-md) !important;
    transform: translateY(-1px) !important;
  }

  .book-section {
    margin-bottom: 32px;
    background: #ffffff;
    border-radius: var(--radius-lg);
    padding: 24px;
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-normal);
  }

  .book-section:hover {
    box-shadow: var(--shadow-md);
  }

  .book-section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .book-section-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .book-section-title::before {
    content: '';
    width: 4px;
    height: 20px;
    background: var(--primary-color);
    border-radius: 2px;
  }

  .book-section-more {
    font-size: 14px;
    color: var(--text-muted);
    transition: all var(--transition-fast);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border-radius: 16px;
  }

  .book-section-more:hover {
    color: var(--primary-color);
    background: var(--primary-light);
  }

  .book-section-more.expanded {
    color: var(--primary-color);
  }

  .book-list {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    padding-bottom: 8px;
    transition: all var(--transition-normal);
  }

  .book-list.book-list-expanded {
    flex-wrap: wrap;
    overflow-x: visible;
  }

  .book-list::-webkit-scrollbar {
    height: 4px;
  }

  .book-list::-webkit-scrollbar-track {
    background: var(--bg-light);
    border-radius: 2px;
  }

  .book-list::-webkit-scrollbar-thumb {
    background: var(--border-color);
    border-radius: 2px;
  }

  .book-card {
    min-width: 140px;
    background: #ffffff;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: pointer;
    transition: all var(--transition-normal);
    border: 1px solid var(--border-color);
  }

  .book-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
    border-color: var(--primary-color);
  }

  .book-card-image {
    width: 100%;
    height: 190px;
    object-fit: cover;
    transition: transform var(--transition-slow);
  }

  .book-card:hover .book-card-image {
    transform: scale(1.05);
  }

  .book-card-content {
    padding: 12px;
  }

  .book-card-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color var(--transition-fast);
  }

  .book-card:hover .book-card-title {
    color: var(--primary-color);
  }

  .book-card-author {
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 8px;
  }

  .book-card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: var(--text-muted);
  }

  .book-card-rating {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #ffa800;
    font-weight: 500;
  }
</style>
