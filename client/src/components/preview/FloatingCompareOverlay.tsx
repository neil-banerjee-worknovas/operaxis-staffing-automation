import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Maximize2, GitCompare, FileText, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { A4Page } from './A4Page';

interface FloatingCompareOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  originalContent: React.ReactNode;
  enhancedContent: React.ReactNode;
  originalTitle?: string;
  enhancedTitle?: string;
}

type ViewMode = 'compare' | 'original' | 'enhanced';

export function FloatingCompareOverlay({
  isOpen,
  onClose,
  originalContent,
  enhancedContent,
  originalTitle = "Original Resume",
  enhancedTitle = "AI-Enhanced Resume"
}: FloatingCompareOverlayProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('compare');
  const [zoom, setZoom] = useState(0.65); // Start at 65% to fit both A4 pages

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Reset view mode when opening
  useEffect(() => {
    if (isOpen) {
      setViewMode('compare');
      setZoom(0.65);
    }
  }, [isOpen]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.3));

  const overlayVariants = {
    hidden: { 
      opacity: 0,
      backdropFilter: 'blur(0px)'
    },
    visible: { 
      opacity: 1,
      backdropFilter: 'blur(8px)',
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0,
      backdropFilter: 'blur(0px)',
      transition: { duration: 0.2 }
    }
  };

  const panelVariants = {
    hiddenLeft: { 
      x: '-100%',
      opacity: 0,
      scale: 0.95
    },
    hiddenRight: { 
      x: '100%',
      opacity: 0,
      scale: 0.95
    },
    show: { 
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring",
        damping: 25,
        stiffness: 120
      }
    },
    floatOut: { 
      x: viewMode === 'original' ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.4, ease: "easeInOut" }
    },
    exit: { 
      opacity: 0,
      scale: 0.9,
      transition: { duration: 0.2 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 bg-wn-navy/80 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Toolbar */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10"
          >
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-lg border border-white/20">
              {/* View Mode Buttons */}
              <Button
                variant={viewMode === 'compare' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('compare')}
                className="text-xs"
              >
                <GitCompare className="h-3 w-3 mr-1" />
                Compare
              </Button>
              <Button
                variant={viewMode === 'original' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('original')}
                className="text-xs"
              >
                <FileText className="h-3 w-3 mr-1" />
                Original
              </Button>
              <Button
                variant={viewMode === 'enhanced' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('enhanced')}
                className="text-xs"
              >
                <Star className="h-3 w-3 mr-1" />
                Enhanced
              </Button>
              
              <div className="w-px h-6 bg-gray-300 mx-1" />
              
              {/* Zoom Controls */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleZoomOut}
                className="text-xs"
              >
                <ZoomOut className="h-3 w-3" />
              </Button>
              <span className="text-xs text-gray-600 px-2 min-w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleZoomIn}
                className="text-xs"
              >
                <ZoomIn className="h-3 w-3" />
              </Button>
              
              <div className="w-px h-6 bg-gray-300 mx-1" />
              
              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-xs hover:bg-red-50 hover:text-red-600"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </motion.div>

          {/* Content Area */}
          <div className="pt-20 pb-8 px-8 h-full overflow-auto">
            <div className={`flex gap-8 justify-center h-full ${viewMode === 'compare' ? '' : 'items-center'}`}>
              
              {/* Original Panel */}
              <AnimatePresence>
                {(viewMode === 'compare' || viewMode === 'original') && (
                  <motion.div
                    variants={panelVariants}
                    initial="hiddenLeft"
                    animate="show"
                    exit={viewMode === 'enhanced' ? "floatOut" : "exit"}
                    className="flex flex-col items-center"
                  >
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-sm font-medium text-white/90 mb-4 text-center"
                    >
                      {originalTitle}
                    </motion.h3>
                    
                    <div className="overflow-auto rounded-lg shadow-2xl border border-white/10">
                      <A4Page scale={zoom}>
                        {originalContent}
                      </A4Page>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Enhanced Panel */}
              <AnimatePresence>
                {(viewMode === 'compare' || viewMode === 'enhanced') && (
                  <motion.div
                    variants={panelVariants}
                    initial="hiddenRight"
                    animate="show"
                    exit={viewMode === 'original' ? "floatOut" : "exit"}
                    className="flex flex-col items-center"
                  >
                    <motion.h3
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-sm font-medium text-white/90 mb-4 text-center flex items-center gap-2"
                    >
                      <Star className="h-4 w-4 text-wn-blueSoft" />
                      {enhancedTitle}
                      <span className="text-xs bg-wn-blueAccent text-white px-2 py-1 rounded-full">
                        90+ Target
                      </span>
                    </motion.h3>
                    
                    <div className="overflow-auto rounded-lg shadow-2xl border-2 border-wn-blueSoft/30">
                      <A4Page scale={zoom}>
                        {enhancedContent}
                      </A4Page>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}