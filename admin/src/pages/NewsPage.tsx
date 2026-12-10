import { ImageUpload } from '@/components/ImageUpload';
import { useCallback, useEffect, useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, Switch, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import {
  contentApi,
  getErrorMessage,
  isDemoMode,
  type AdminNews,
  type CategoryOption,
} from '@/api/content';

interface NewsRecord extends AdminNews {
  published_at?: string;
  created_at?: string;
}

interface NewsFormValues {
  title_zh: string;
  title_en?: string;
  category_id: number;
  summary_zh?: string;
  content_zh?: string;
  cover_image?: string;
  is_published?: boolean;
}

const mockCategories: CategoryOption[] = [
  { id: 1, name_zh: '企业新闻', name_en: 'Corporate News' },
  { id: 2, name_zh: '行业洞察', name_en: 'Industry Insights' },
  { id: 3, name_zh: '技术动态', name_en: 'Tech Updates' },
];

const mockNews: NewsRecord[] = [
  { id: 1, title_zh: '锦囊信息荣获"2026年度优秀数字化转型服务商"', title_en: '', category_id: 1, is_published: true, published_at: '2026-08-15' },
  { id: 2, title_zh: '成都研发中心正式启用，强化西南区域服务能力', title_en: '', category_id: 3, is_published: true, published_at: '2026-08-10' },
  { id: 3, title_zh: '2026年中国企业数字化转型趋势洞察', title_en: '', category_id: 2, is_published: true, published_at: '2026-08-05' },
  { id: 4, title_zh: '锦囊信息与华东理工大学达成产学研战略合作', title_en: '', category_id: 1, is_published: true, published_at: '2026-07-28' },
  { id: 5, title_zh: '新一代智能化产品家族隆重发布', title_en: '', category_id: 1, is_published: true, published_at: '2026-07-20' },
];

export function NewsPage() {
  const [news, setNews] = useState<NewsRecord[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>(mockCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<NewsFormValues>();

  const loadNews = useCallback(async () => {
    try {
      if (isDemoMode()) {
        setNews(mockNews);
        setCategories(mockCategories);
        return;
      }
      const [list, categoryList] = await Promise.all([
        contentApi.listNews(),
        contentApi.getNewsCategories(),
      ]);
      setNews(list.items.map(item => ({
        ...item,
        published_at: (item.published_at || '').slice(0, 10),
      })));
      setCategories(categoryList);
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  }, []);

  useEffect(() => { void loadNews(); }, [loadNews]);

  const categoryName = (id: number) => categories.find(c => c.id === id)?.name_zh || '-';

  const columns: ColumnsType<NewsRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title_zh', ellipsis: true },
    { title: '分类', dataIndex: 'category_id', render: (v: number) => <Tag color="blue">{categoryName(v)}</Tag> },
    { title: '状态', dataIndex: 'is_published', render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{v ? '已发布' : '草稿'}</Tag> },
    { title: '发布日期', dataIndex: 'published_at' },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleOpen(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleOpen = (record?: NewsRecord) => {
    setEditingId(record?.id ?? null);
    form.resetFields();
    if (record) {
      form.setFieldsValue({
        title_zh: record.title_zh,
        title_en: record.title_en || '',
        category_id: record.category_id,
        summary_zh: record.summary_zh || '',
        content_zh: record.content_zh || '',
        is_published: record.is_published,
      });
    } else {
      form.setFieldsValue({ is_published: true });
    }
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const payload = {
        title_zh: values.title_zh,
        title_en: values.title_en || '',
        summary_zh: values.summary_zh || '',
        content_zh: values.content_zh || '',
        category_id: values.category_id,
        cover_image: values.cover_image || '',
        is_published: !!values.is_published,
      };
      if (editingId) {
        await contentApi.updateNews(editingId, payload);
      } else {
        await contentApi.createNews(payload);
      }
      message.success(editingId ? '新闻已更新' : '新闻已发布');
      setModalOpen(false);
      await loadNews();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await contentApi.deleteNews(id);
      message.success('已删除');
      await loadNews();
    } catch (error) {
      message.error(getErrorMessage(error));
    }
  };

  return (
    <Card
      title="新闻管理"
      extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>发布新闻</Button>}
    >
      <Table columns={columns} dataSource={news} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal
        title={editingId ? '编辑新闻' : '发布新闻'}
        open={modalOpen}
        width={700}
        onOk={handleSubmit}
        confirmLoading={submitting}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title_zh" label="中文标题" rules={[{ required: true, message: '请输入新闻标题' }]}>
            <Input placeholder="请输入新闻标题" />
          </Form.Item>
          <Form.Item name="title_en" label="英文标题">
            <Input placeholder="请输入英文标题" />
          </Form.Item>
          <Form.Item name="category_id" label="新闻分类" rules={[{ required: true, message: '请选择分类' }]}>
            <Select placeholder="请选择分类">
              {categories.map(c => <Select.Option key={c.id} value={c.id}>{c.name_zh}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="cover_image" label="封面图片">
            <ImageUpload />
          </Form.Item>
          <Form.Item name="summary_zh" label="摘要">
            <Input.TextArea rows={3} placeholder="请输入新闻摘要" />
          </Form.Item>
          <Form.Item name="content_zh" label="正文内容">
            <Input.TextArea rows={8} placeholder="请输入新闻正文（支持 HTML）" />
          </Form.Item>
          <Form.Item name="is_published" label="发布状态" valuePropName="checked">
            <Switch checkedChildren="发布" unCheckedChildren="草稿" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
