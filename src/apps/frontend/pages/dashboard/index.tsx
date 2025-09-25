import * as React from 'react';
import { Link } from 'react-router-dom';

import { Button, H2, VerticalStackLayout } from 'frontend/components';
import routes from 'frontend/constants/routes';

const Dashboard: React.FC = () => (
  <div className="p-6">
    <VerticalStackLayout gap={6}>
      <H2>Welcome to the Dashboard</H2>
      <div className="rounded-lg border border-stroke bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
        <div className="flex gap-4">
          <Link to={routes.TASKS}>
            <Button>Manage Tasks</Button>
          </Link>
        </div>
      </div>
    </VerticalStackLayout>
  </div>
);

export default Dashboard;
