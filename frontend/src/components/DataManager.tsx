import React, { useState } from 'react';
import { Card, Button, message, Table, Space, Popconfirm } from 'antd';
import axios from 'axios';
import './DataManager.css';

const DataManager: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [dataList, setDataList] = useState<any[]>([]);

  const handleFetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/api/fetch-data', {
        indices: ['CSI500', 'HS300', 'CSI1000', 'SZ50'],
      });
      message.success('数据获取完成');
      setDataList(response.data?.data || []);
    } catch (error) {
      message.error('数据获取失败');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '指数',
      dataIndex: 'index',
      key: 'index',
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '收盘价',
      dataIndex: 'close',
      key: 'close',
    },
    {
      title: '期货价格',
      dataIndex: 'futures_price',
      key: 'futures_price',
    },
    {
      title: '基差',
      dataIndex: 'basis',
      key: 'basis',
    },
  ];

  return (
    <div className="data-manager">
      <Card title="数据管理" bordered={false}>
        <Space style={{ marginBottom: 24 }}>
          <Button type="primary" onClick={handleFetchData} loading={loading}>
            获取最新数据
          </Button>
          <Popconfirm
            title="清除所有数据"
            description="确定要清除所有本地数据吗？"
            onConfirm={() => {
              setDataList([]);
              message.success('数据已清除');
            }}
          >
            <Button danger>清除数据</Button>
          </Popconfirm>
        </Space>

        <Table
          columns={columns}
          dataSource={dataList}
          pagination={{ pageSize: 20 }}
          loading={loading}
          size="small"
        />
      </Card>
    </div>
  );
};

export default DataManager;
