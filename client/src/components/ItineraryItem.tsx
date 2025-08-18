import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, MapPin, Calendar, FileText } from "lucide-react";
import type { ItineraryItem } from "@shared/schema";

interface ItineraryItemProps {
  item: ItineraryItem;
  onUpdate: (item: ItineraryItem) => void;
  onDelete: (itemId: string) => void;
}

export function ItineraryItemComponent({ item, onUpdate, onDelete }: ItineraryItemProps) {
  const handleEdit = () => {
    onUpdate(item);
  };

  const formatDateWithPrecision = (dateStr: string | undefined, precision: string | undefined): string => {
    if (!dateStr) return "";
    
    switch (precision) {
      case "year":
        return dateStr;
      case "month-year":
        return dateStr;
      case "full":
      default:
        const date = new Date(dateStr);
        if (!isNaN(date.getTime())) {
          return date.toLocaleDateString(undefined, { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          });
        }
        return dateStr;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-lg">{item.title}</h4>
              {item.type && (
                <span className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-600">
                  {item.type}
                </span>
              )}
            </div>
            <div className="flex items-center text-sm text-slate-600">
              <MapPin className="h-3 w-3 mr-1" />
              {item.city}, {item.state && `${item.state}, `}{item.country}
            </div>
            {item.address && (
              <p className="text-sm text-slate-500">{item.address}</p>
            )}
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEdit}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {(item.startDate || item.endDate || item.notes) && (
        <CardContent className="pt-0">
          {(item.startDate || item.endDate) && (
            <div className="flex items-center text-sm text-slate-600 mb-2">
              <Calendar className="h-3 w-3 mr-1" />
              {item.startDate && formatDateWithPrecision(item.startDate, item.startDatePrecision)}
              {item.startDate && item.endDate && " - "}
              {item.endDate && formatDateWithPrecision(item.endDate, item.endDatePrecision)}
            </div>
          )}
          
          {item.notes && (
            <div className="flex items-start text-sm text-slate-600">
              <FileText className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">{item.notes}</span>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}