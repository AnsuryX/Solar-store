import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function OrderConfirmed() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
        </motion.div>

        <h1 className="font-heading text-3xl font-bold text-foreground mb-3">
          Order Confirmed
        </h1>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          Thank you for choosing SolarGear. Your order has been placed successfully. 
          You'll receive a confirmation email with tracking details shortly.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/products">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading rounded-sm group">
              Continue Shopping
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" className="font-heading rounded-sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}