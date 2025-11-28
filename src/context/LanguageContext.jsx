import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const translations = {
  en: {
    brand: 'Portfolio SPA',
    footer: 'Portfolio & Blog Application. All rights reserved.',
    nav: {
      home: 'Home',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
      login: 'Login',
      register: 'Register',
      admin: 'Admin',
      logout: 'Logout',
    },
    toggles: {
      theme: 'Theme',
      language: 'Language',
      dark: 'Dark',
      light: 'Light',
      zh: '中文',
      en: 'EN',
    },
    home: {
      welcome: 'Welcome',
      title: 'Full-Stack Portfolio & Blog',
      subtitle:
        'Showcasing professional projects and long-form writing, powered by a secure Node.js API and a modern React single-page experience.',
      productionTitle: 'Production Ready',
      productionBody: 'Node.js, Express, MongoDB Atlas',
      authTitle: 'Auth + CRUD',
      authBody: 'JWT security with admin dashboard controls',
    },
    projects: {
      title: 'Projects',
      subtitle: 'All portfolio work is sourced directly from the live API.',
      loading: 'Loading projects...',
      error: 'Unable to load projects',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Long-form reflections directly powered by the API.',
      loading: 'Loading posts...',
      error: 'Unable to load blog posts',
      detailTitle: 'Blog Post',
      commentsTitle: 'Comments',
      commentsEmpty: 'No comments yet.',
      commentPlaceholder: 'Share your thoughts',
      commentCta: 'Post Comment',
      commentLoading: 'Posting...',
      commentError: 'Unable to load comments',
      commentSubmitError: 'Unable to post comment',
      loginPrompt: 'Login to add a comment.',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Reach out via the live API contact endpoint.',
      placeholders: { name: 'Name', email: 'Email', message: 'Message' },
      success: 'Message sent successfully.',
      error: 'Unable to send message',
      cta: 'Send Message',
      loading: 'Sending...',
    },
    auth: {
      loginTitle: 'Login',
      loginSubtitle: 'Access the protected admin dashboard.',
      registerTitle: 'Register',
      registerSubtitle: 'Create an admin/blog author account.',
      email: 'Email',
      password: 'Password',
      username: 'Username',
      loginButton: 'Login',
      loginLoading: 'Entering...',
      registerButton: 'Register',
      registerLoading: 'Creating account...',
    },
    admin: {
      title: 'Admin Dashboard',
      subtitle: 'Manage portfolio projects and blog posts with secure API calls.',
      projectManager: 'Project Manager',
      blogManager: 'Blog Manager',
      form: {
        title: 'Title',
        description: 'Description',
        repoUrl: 'Repository URL',
        liveUrl: 'Live URL',
        content: 'Content',
      },
      ctas: {
        addProject: 'Add Project',
        updateProject: 'Update Project',
        addPost: 'Add Post',
        updatePost: 'Update Post',
        cancel: 'Cancel',
      },
      statuses: {
        loadError: 'Failed to load dashboard data',
        projectCreated: 'Project created',
        projectUpdated: 'Project updated',
        projectSaveError: 'Project save failed',
        projectDeleted: 'Project deleted',
        projectDeleteError: 'Unable to delete project',
        blogCreated: 'Blog post created',
        blogUpdated: 'Blog post updated',
        blogSaveError: 'Blog save failed',
        blogDeleted: 'Blog post deleted',
        blogDeleteError: 'Unable to delete blog post',
      },
      confirm: {
        deleteProject: 'Delete this project?',
        deletePost: 'Delete this blog post?',
      },
    },
    shared: {
      repository: 'Repository',
      liveDemo: 'Live Demo',
      edit: 'Edit',
      delete: 'Delete',
      readDetails: 'Read Details',
      loading: 'Loading...',
      error: 'Something went wrong',
    },
  },
  zh: {
    brand: '作品集博客',
    footer: '作品集与博客应用 保留所有权利',
    nav: {
      home: '主页',
      projects: '项目',
      blog: '博客',
      contact: '联系',
      login: '登录',
      register: '注册',
      admin: '后台',
      logout: '退出',
    },
    toggles: {
      theme: '主题',
      language: '语言',
      dark: '深色',
      light: '浅色',
      zh: '中文',
      en: 'EN',
    },
    home: {
      welcome: '欢迎',
      title: '全栈作品集与博客',
      subtitle: '一个由安全 Node.js API 与现代 React 单页驱动的专业项目与长文展示平台。',
      productionTitle: '生产级',
      productionBody: 'Node.js、Express、MongoDB Atlas',
      authTitle: '认证与 CRUD',
      authBody: 'JWT 安全 + 后台管理控制',
    },
    projects: {
      title: '项目集',
      subtitle: '所有项目都来自实时 API。',
      loading: '正在加载项目…',
      error: '无法加载项目',
    },
    blog: {
      title: '博客',
      subtitle: '所有文章由实时 API 驱动。',
      loading: '正在加载文章…',
      error: '无法加载文章',
      detailTitle: '博客文章',
      commentsTitle: '评论',
      commentsEmpty: '暂无评论。',
      commentPlaceholder: '说点什么',
      commentCta: '发布评论',
      commentLoading: '正在发布…',
      commentError: '无法加载评论',
      commentSubmitError: '无法发布评论',
      loginPrompt: '登录后可发表评论。',
    },
    contact: {
      title: '联系',
      subtitle: '通过实时 API 联系我。',
      placeholders: { name: '姓名', email: '邮箱', message: '留言' },
      success: '发送成功。',
      error: '发送失败',
      cta: '发送',
      loading: '发送中…',
    },
    auth: {
      loginTitle: '登录',
      loginSubtitle: '访问受保护的后台。',
      registerTitle: '注册',
      registerSubtitle: '创建管理员/作者账号。',
      email: '邮箱',
      password: '密码',
      username: '用户名',
      loginButton: '登录',
      loginLoading: '正在进入…',
      registerButton: '注册',
      registerLoading: '正在创建…',
    },
    admin: {
      title: '后台控制台',
      subtitle: '安全地管理项目与博客文章。',
      projectManager: '项目管理',
      blogManager: '博客管理',
      form: {
        title: '标题',
        description: '描述',
        repoUrl: '代码仓库链接',
        liveUrl: '线上地址',
        content: '内容',
      },
      ctas: {
        addProject: '新增项目',
        updateProject: '更新项目',
        addPost: '新增文章',
        updatePost: '更新文章',
        cancel: '取消',
      },
      statuses: {
        loadError: '无法加载后台数据',
        projectCreated: '项目已创建',
        projectUpdated: '项目已更新',
        projectSaveError: '保存项目失败',
        projectDeleted: '项目已删除',
        projectDeleteError: '项目删除失败',
        blogCreated: '文章已创建',
        blogUpdated: '文章已更新',
        blogSaveError: '保存文章失败',
        blogDeleted: '文章已删除',
        blogDeleteError: '文章删除失败',
      },
      confirm: {
        deleteProject: '确认删除该项目？',
        deletePost: '确认删除该文章？',
      },
    },
    shared: {
      repository: '代码仓库',
      liveDemo: '在线演示',
      edit: '编辑',
      delete: '删除',
      readDetails: '查看详情',
      loading: '加载中…',
      error: '发生错误',
    },
  },
};

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en';
  return localStorage.getItem('portfolio_language') || 'en';
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem('portfolio_language', language);
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'zh' : 'en'));

  const t = (path) => path.split('.').reduce((acc, key) => acc?.[key], translations[language]) ?? path;

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
