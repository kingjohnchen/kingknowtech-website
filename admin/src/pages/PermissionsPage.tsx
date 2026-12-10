import { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, message, Popconfirm, Tree } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface PermissionRecord {
  id: number;
  name: string;
  code: string;
  module: string;
  description: string;
  is_active: boolean;
}

const mockPermissions: PermissionRecord[] = [
  { id: 1, name: '查看产品', code: 'product:view', module: '产品管理', description: '查看产品列表和详情', is_active: true },
  { id: 2, name: '创建产品', code: 'product:create', module: '产品管理', description: '创建新产品', is_active: true },
  { id: 3, name: '编辑产品', code: 'product:update', module: '产品管理', description: '修改产品信息', is_active: true },
  { id: 4, name: '删除产品', code: 'product:delete', module: '产品管理', description: '删除产品', is_active: true },
  { id: 5, name: '查看新闻', code: 'news:view', module: '新闻管理', description: '查看新闻列表和详情', is_active: true },
  { id: 6, name: '创建新闻', code: 'news:create', module: '新闻管理', description: '发布新闻', is_active: true },
  { id: 7, name: '编辑新闻', code: 'news:update', module: '新闻管理', description: '修改新闻内容', is_active: true },
  { id: 8, name: '查看网点', code: 'store:view', module: '网点管理', description: '查看网点信息', is_active: true },
  { id: 9, name: '创建网点', code: 'store:create', module: '网点管理', description: '添加新网点', is_active: true },
  { id: 10, name: '审核合作', code: 'franchise:update', module: '合作管理', description: '审核合作申请', is_active: true },
];

const permissionTree = [
  { title: '产品管理', key: 'module-product', children: [{ title: '查看产品', key: '1' }, { title: '创建产品', key: '2' }, { title: '编辑产品', key: '3' }, { title: '删除产品', key: '4' }] },
  { title: '新闻管理', key: 'module-news', children: [{ title: '查看新闻', key: '5' }, { title: '创建新闻', key: '6' }, { title: '编辑新闻', key: '7' }] },
  { title: '网点管理', key: 'module-store', children: [{ title: '查看网点', key: '8' }, { title: '创建网点', key: '9' }] },
  { title: '合作管理', key: 'module-franchise', children: [{ title: '审核合作', key: '10' }] },
];

export function PermissionsPage() {
  const [permissions] = useState(mockPermissions);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPermission, setEditingPermission] = useState<PermissionRecord | null>(null);
  const [form] = Form.useForm();

  const columns: ColumnsType<PermissionRecord> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '权限名称', dataIndex: 'name' },
    { title: '权限编码', dataIndex: 'code', render: (v: string) => <Tag color="purple">{v}</Tag> },
    { title: '所属模块', dataIndex: 'module' },
    { title: '描述', dataIndex: 'description' },
    { title: '状态', dataIndex: 'is_active', render: (v: boolean) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag> },
    {
      title: '操作',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Popconfirm title="确认删除？" onConfirm={() => message.success('已删除')}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleEdit = (perm: PermissionRecord) => {
    setEditingPermission(perm);
    form.setFieldsValue({
      name: perm.name,
      code: perm.code,
      module: perm.module,
      description: perm.description,
    });
    setModalOpen(true);
  };
  return (
    <div>
      <Card
        title="权限管理"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingPermission(null); form.resetFields(); setModalOpen(true); }}>新增权限</Button>}
      >
        <Table columns={columns} dataSource={permissions} rowKey="id" pagination={{ pageSize: 10 }} />

        <Modal title={editingPermission ? "编辑权限" : "新增权限"} open={modalOpen} onOk={() => { message.success('操作成功'); setModalOpen(false); }} onCancel={() => setModalOpen(false)}>
          <Form form={form} layout="vertical">
            <Form.Item name="name" label="权限名称" rules={[{ required: true }]}>
              <Input placeholder="请输入权限名称" />
            </Form.Item>
            <Form.Item name="code" label="权限编码" rules={[{ required: true }]}>
              <Input placeholder="如: product:view" />
            </Form.Item>
            <Form.Item name="module" label="所属模块">
              <Input placeholder="如: 产品管理" />
            </Form.Item>
            <Form.Item name="description" label="描述">
              <Input.TextArea rows={3} />
            </Form.Item>
          </Form>
        </Modal>
      </Card>

      <Card title="权限结构" style={{ marginTop: 16 }}>
        <Tree defaultExpandAll treeData={permissionTree} />
      </Card>
    </div>
  );
}
