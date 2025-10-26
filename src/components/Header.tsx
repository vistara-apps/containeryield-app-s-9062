import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell } from 'lucide-react';
import { Button } from './ui/Button';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-bg/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-semibold text-text">ContainerYield</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5" />
            </Button>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};