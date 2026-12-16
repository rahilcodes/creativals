import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { articleSchema } from '../config/schema';
import { getArticleBySlug, getAllArticles } from '../data/blogArticles';
import BlogArticleTemplate from '../templates/BlogArticleTemplate';

const BlogArticlePage = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  useSEO({
    title: article ? article.metaTitle : 'Blog | Creativals',
    description: article ? article.metaDesc : '',
    keywords: article ? article.keywords : '',
    ogType: 'article',
    schema: article ? articleSchema(article) : null,
  });

  if (!article) return <Navigate to="/blog" replace />;

  return <BlogArticleTemplate article={article} allArticles={getAllArticles()} />;
};

export default BlogArticlePage;
