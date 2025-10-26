import React from 'react';
import { Container } from '../types';
import { Card } from './ui/Card';
import { GradeBadge } from './ui/GradeBadge';
import { Button } from './ui/Button';
import { MapPin, TrendingUp } from 'lucide-react';

interface ContainerCardProps {
  container: Container;
  variant?: 'list' | 'grid';
  onInvest?: () => void;
  onBook?: () => void;
}

export const ContainerCard: React.FC<ContainerCardProps> = ({ 
  container, 
  variant = 'grid',
  onInvest,
  onBook
}) => {
  const isAvailable = container.availabilityStatus === 'available';
  
  if (variant === 'list') {
    return (
      <Card variant="hover" className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-surface rounded-md flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded"></div>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-text">{container.location}</h3>
              <GradeBadge grade={container.gradeRating} />
            </div>
            <div className="flex items-center space-x-4 text-sm text-textMuted">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {container.currentOccupancyRate}% occupied
              </span>
              <span className="flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                {container.projectedYield}% yield
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-xl font-semibold text-text">${container.pricePerMonth}</div>
            <div className="text-sm text-textMuted">per month</div>
          </div>
          <div className="flex space-x-2">
            {isAvailable && onBook && (
              <Button variant="secondary" size="sm" onClick={onBook}>
                Book
              </Button>
            )}
            {onInvest && (
              <Button size="sm" onClick={onInvest}>
                Invest
              </Button>
            )}
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="hover" className="space-y-4">
      <div className="w-full h-32 bg-surface rounded-md flex items-center justify-center">
        <div className="w-16 h-16 bg-primary rounded"></div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-text">{container.location}</h3>
          <GradeBadge grade={container.gradeRating} />
        </div>
        
        <div className="flex items-center justify-between text-sm text-textMuted">
          <span className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {container.currentOccupancyRate}% occupied
          </span>
          <span className="flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            {container.projectedYield}% yield
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xl font-semibold text-text">${container.pricePerMonth}</div>
            <div className="text-xs text-textMuted">per month</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-accent">{container.sharesAvailable}</div>
            <div className="text-xs text-textMuted">shares available</div>
          </div>
        </div>
        
        <div className="flex space-x-2 pt-2">
          {isAvailable && onBook && (
            <Button variant="secondary" size="sm" className="flex-1" onClick={onBook}>
              Book Now
            </Button>
          )}
          {onInvest && (
            <Button size="sm" className="flex-1" onClick={onInvest}>
              Buy Shares
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};