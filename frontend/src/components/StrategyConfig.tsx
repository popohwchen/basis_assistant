import React, { useState } from 'react';
import { Form, Select, InputNumber, Button, Card, Row, Col, Space, message } from 'antd';
import axios from 'axios';
import './StrategyConfig.css';

interface StrategyConfigProps {
  onBacktestResults: (data: any) => void;
}

const StrategyConfig: React.FC<StrategyConfigProps> = ({ onBacktestResults }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const indices = [
    { label: '中证500 (CSI500)', value: 'CSI500' },
    { label: '沪深300 (HS300)', value: 'HS300' },
    { label: '中证1000 (CSI1000)', value: 'CSI1000' },
    { label: '深证50 (SZ50)', value: 'SZ50' },
  ];

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/api/backtest', values);
      onBacktestResults(response.data);
      message.success('回测完成');
    } catch (error) {
      message.error('回测失败');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="strategy-config">
      <Card title="策略配置" bordered={false}>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            index: 'CSI500',
            shortContracts: 2,
            shortRatio: 50,
            basisRangeMin: -200,
            basisRangeMax: 200,
            startDate: '2022-01-01',
            endDate: '2024-12-31',
          }}
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="指数选择"
                name="index"
                rules={[{ required: true, message: '请选择指数' }]}
              >
                <Select options={indices} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="多头初始权重"
                name="longWeight"
                rules={[{ required: true }]}
              >
                <InputNumber min={0} max={100} step={5} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="空头合约数"
                name="shortContracts"
                rules={[{ required: true }]}
              >
                <InputNumber min={1} max={10} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="单合约配置比例 (%)"
                name="shortRatio"
                rules={[{ required: true }]}
              >
                <InputNumber min={0} max={100} step={5} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="年化基差下限 (bp)"
                name="basisRangeMin"
                rules={[{ required: true }]}
              >
                <InputNumber />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="年化基差上限 (bp)"
                name="basisRangeMax"
                rules={[{ required: true }]}
              >
                <InputNumber />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="回测起始日期"
                name="startDate"
                rules={[{ required: true }]}
              >
                <input type="date" style={{ width: '100%', padding: '8px' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="回测结束日期"
                name="endDate"
                rules={[{ required: true }]}
              >
                <input type="date" style={{ width: '100%', padding: '8px' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={loading}>
                运行回测
              </Button>
              <Button onClick={() => form.resetFields()}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default StrategyConfig;
