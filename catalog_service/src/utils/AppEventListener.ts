import { EventEmitter } from "events";
import { ElasticSearchService } from "../services/elasticsearchService";

export interface EventPayload {
  event: "createProduct" | "updateProduct" | "deleteProduct";
  data: unknown;
}

export class AppEventListener extends EventEmitter {
  private constructor() {
    super();
  }

  private static _instance: AppEventListener;
  private eventName = "ELASTIC_SEARCH_EVENT";

  static get instance() {
    return this._instance || (this._instance = new AppEventListener());
  }

  notify(payload: EventPayload) {
    this.emit(this.eventName, payload);
  }

  listen(elasticSearchInstance: ElasticSearchService) {
    this.on(this.eventName, (payload: EventPayload) => {
      console.log("Event received :", payload);
      elasticSearchInstance.handleEvents(payload);
    });
  }
}
