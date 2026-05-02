export interface SDUIComponent {
  type: string;
  data: any;
}

export interface ScreenResponse {
  screen: {
    screen_id: string;
    version: string;
    feature_flags: Record<string, boolean>;
    components: SDUIComponent[];
  };
}
