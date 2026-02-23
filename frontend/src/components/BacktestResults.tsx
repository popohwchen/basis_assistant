import React from 'react';
import { Card, Row, Col, Statistic, Empty } from 'antd';
import ReactECharts from 'echarts-for-react';
import './BacktestResults.css';

interface BacktestResultsProps {
  data: any;
}

const BacktestResults: React.FC<BacktestResultsProps> = ({ data }) => {
  if (!data) {
    return <Empty description="暂无回测结果，请先运行回测" />;
  }

  const chartOptions = {
    cumulative_return: {
      title: { text: '策略累计收益' },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: data?.dates || [] },
      yAxis: { type: 'value' },
      series: [
        { name: '策略', type: 'line', data: data?.cumulative_returns || [] },
        { name: '基准', type: 'line', data: data?.benchmark_returns || [] },
      ],
    },
    basis_spread: {
      title: { text: '基差快照' },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: data?.dates || [] },
      yAxis: { type: 'value' },
      series: [
        { name: '年化基差', type: 'line', data: data?.basis_spread || [] },
      ],
    },
    position: {
      title: { text: '头寸变化' },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: data?.dates || [] },
      yAxis: { type: 'value' },
      series: [
        { name: '多头权重', type: 'line', data: data?.long_position || [] },
        { name: '空头合约数', type: 'line', data: data?.short_contracts || [] },
      ],
    },
  };

  return (
    <div className="backtest-results">
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总收益率"
              value={data?.total_return}
              suffix="%"
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="年化收益率"
              value={data?.annual_return}
              suffix="%"
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="夏普比率"
              value={data?.sharpe_ratio}
              precision={2}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="最大回撤"
              value={data?.max_drawdown}
              suffix="%"
              precision={2}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} lg={12}>
          <Card title="策略收益">
            <ReactECharts option={chartOptions.cumulative_return} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="基差变化">
            <ReactECharts option={chartOptions.basis_spread} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col xs={24}>
          <Card title="头寸变化">
            <ReactECharts option={chartOptions.position} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default BacktestResults;
