import React, { useState } from 'react';
import { ContainerCard } from './ContainerCard';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { mockContainers } from '../data/mockData';
import { Search, Filter, MapPin } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const Marketplace: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false);
  const [selectedContainer, setSelectedContainer] = useState<any>(null);
  const [paid, setPaid] = useState(false);
  
  const { createSession } = usePaymentContext();

  const filteredContainers = mockContainers.filter(container => {
    const matchesSearch = container.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'all' || container.gradeRating === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleInvest = (container: any) => {
    setSelectedContainer(container);
    setShowInvestModal(true);
  };

  const handleBook = (container: any) => {
    setSelectedContainer(container);
    setShowBookModal(true);
  };

  const handleInvestmentPurchase = async () => {
    try {
      await createSession('$100');
      setPaid(true);
      setShowInvestModal(false);
      // In a real app, this would update the user's portfolio
    } catch (error) {
      console.error('Investment failed:', error);
    }
  };

  const handleBookingPurchase = async () => {
    try {
      await createSession(`$${selectedContainer.pricePerMonth}`);
      setPaid(true);
      setShowBookModal(false);
      // In a real app, this would create a booking
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Search and Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textMuted" />
            <input
              type="text"
              placeholder="Search by location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-md text-text placeholder-textMuted focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="px-4 py-2 bg-surface border border-border rounded-md text-text focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Grades</option>
            <option value="A">Grade A</option>
            <option value="B">Grade B</option>
            <option value="C">Grade C</option>
            <option value="D">Grade D</option>
          </select>
          
          <Button variant="secondary">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </Card>

      {/* Featured Container */}
      {filteredContainers.length > 0 && (
        <Card>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <h3 className="text-lg font-semibold text-text">Featured High-Yield Opportunity</h3>
          </div>
          <ContainerCard
            container={filteredContainers[0]}
            variant="list"
            onInvest={() => handleInvest(filteredContainers[0])}
            onBook={() => handleBook(filteredContainers[0])}
          />
        </Card>
      )}

      {/* Container Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Available Containers</h3>
          <span className="text-sm text-textMuted">{filteredContainers.length} containers found</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContainers.map((container) => (
            <ContainerCard
              key={container.containerId}
              container={container}
              onInvest={() => handleInvest(container)}
              onBook={() => handleBook(container)}
            />
          ))}
        </div>
      </div>

      {/* Investment Modal */}
      {showInvestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <h3 className="text-xl font-semibold text-text mb-4">Invest in {selectedContainer?.location}</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Share Price:</span>
                <span className="text-text font-semibold">$4.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Minimum Investment:</span>
                <span className="text-text font-semibold">$100 (25 shares)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Projected Monthly Yield:</span>
                <span className="text-accent font-semibold">${(selectedContainer?.projectedYield * 100 / 12).toFixed(2)}</span>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button variant="secondary" className="flex-1" onClick={() => setShowInvestModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleInvestmentPurchase}>
                  Invest $100
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Booking Modal */}
      {showBookModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <h3 className="text-xl font-semibold text-text mb-4">Book {selectedContainer?.location}</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Monthly Rate:</span>
                <span className="text-text font-semibold">${selectedContainer?.pricePerMonth}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-textMuted">Platform Fee (0.5%):</span>
                <span className="text-text font-semibold">${(selectedContainer?.pricePerMonth * 0.005).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-border pt-2">
                <span className="text-textMuted">Total:</span>
                <span className="text-text font-semibold">${(selectedContainer?.pricePerMonth * 1.005).toFixed(2)}</span>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button variant="secondary" className="flex-1" onClick={() => setShowBookModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleBookingPurchase}>
                  Book Now
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};