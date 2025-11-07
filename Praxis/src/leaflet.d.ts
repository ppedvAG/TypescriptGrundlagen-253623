declare namespace L {
    interface LatLng {
        lat: number;
        lng: number;
    }
    
    interface MapOptions {
        center: LatLng;
        zoom: number;
    }
    
    interface Map {
        setView(center: LatLng, zoom: number): this;
        on(event: string, fn: (e: any) => void): this;
    }
    
    interface TileLayerOptions {
        attribution?: string;
        maxZoom?: number;
    }
    
    interface TileLayer {
        addTo(map: Map): this;
    }
    
    function map(id: string, options?: MapOptions): Map;
    function tileLayer(urlTemplate: string, options?: TileLayerOptions): TileLayer;
}