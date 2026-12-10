import { useState } from 'react';
import { Upload, message, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import { uploadImage } from '@/api/content';

interface ImageUploadProps {
  value?: string;
  onChange?: (value: string) => void;
  accept?: string;
  maxSize?: number;
}

export function ImageUpload({
  value,
  onChange,
  accept = '.jpg,.jpeg,.png,.gif,.webp',
  maxSize = 5,
}: ImageUploadProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');

  const fileList: UploadFile[] = value
    ? [{ uid: '-1', name: 'image', status: 'done', url: value }]
    : [];

  const handlePreview = async (file: UploadFile) => {
    setPreviewImage(file.url || '');
    setPreviewOpen(true);
  };

  const handleRemove = () => {
    onChange?.('');
  };

  const customRequest = async ({ file, onSuccess, onError }: any) => {
    const f = file as File;
    if (f.size > maxSize * 1024 * 1024) {
      message.error(`文件大小不能超过 ${maxSize}MB`);
      onError?.(new Error('文件过大'));
      return;
    }
    try {
      const res = await uploadImage(f);
      onChange?.(res.url);
      onSuccess?.(res);
    } catch (err: any) {
      message.error(err?.message || '上传失败');
      onError?.(err);
    }
  };

  return (
    <>
      <Upload
        listType="picture-card"
        fileList={fileList}
        onPreview={handlePreview}
        onRemove={handleRemove}
        customRequest={customRequest}
        accept={accept}
        maxCount={1}
        showUploadList={{ showRemoveIcon: true }}
      >
        {!value && (
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>上传图片</div>
          </div>
        )}
      </Upload>
      <Modal
        open={previewOpen}
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <img alt="preview" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </>
  );
}
