import { state } from '../state';
import { bookmark } from '../bookmark';
import { group } from '../group';
import { autoBackdrop } from '../../utility/autoBackdrop';

const groupAndBookmark = {};

groupAndBookmark.render = () => {

  group.item.clear();

  bookmark.item.clear();

  group.item.render();

  bookmark.item.render();

  if (state.get.current().search) {

    if (group.sort.sortable) {

      group.sort.sortable.option('disabled', true);

    }

    if (bookmark.sort.sortable.length > 0) {

      bookmark.sort.sortable.forEach((item) => {

        item.option('disabled', true);

      });

    }


  } else {

    group.sort.bind();

    bookmark.sort.bind();

  }

  autoBackdrop.update();

};

groupAndBookmark.init = () => {
  groupAndBookmark.render();
  autoBackdrop.init();
};

export { groupAndBookmark };
